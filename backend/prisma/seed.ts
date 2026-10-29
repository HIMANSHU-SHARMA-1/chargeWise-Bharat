import 'dotenv/config';
import { PrismaClient, ScenarioType, SourceProvider, OperationalStatus } from '@prisma/client';
import { TOP_50_INDIAN_HUBS } from './data/indian-hubs.js';

const prisma = new PrismaClient();

async function main() {
  console.log('⚡ Starting ChargeWise Bharat National Dataset Ingestion (Top Indian Hubs)...');
  console.log(`📍 Total hubs to seed: ${TOP_50_INDIAN_HUBS.length}`);

  let totalDistricts = 0;
  let totalSites = 0;
  let totalUnits = 0;
  let totalConnectors = 0;

  for (const hub of TOP_50_INDIAN_HUBS) {
    // 1. Upsert District
    const district = await prisma.district.upsert({
      where: { name: hub.name },
      update: { state: hub.state },
      create: { name: hub.name, state: hub.state },
    });
    totalDistricts++;

    // 2. Ingest VAHAN Fleet Demand
    const ratio = hub.vahan.publicChargingRatio ?? 0.20;
    const demandKw2w = hub.vahan.ev2wCount * ratio * 0.5;
    const demandKw3w = hub.vahan.ev3wCount * ratio * 3.0;
    const demandKw4w = hub.vahan.ev4wCount * ratio * 15.0;
    const demandKwComm = hub.vahan.commercialEvCount * ratio * 40.0;
    const totalDemandKw = Number((demandKw2w + demandKw3w + demandKw4w + demandKwComm).toFixed(2));

    await prisma.vahanDemand.create({
      data: {
        districtId: district.id,
        ev2wCount: hub.vahan.ev2wCount,
        ev3wCount: hub.vahan.ev3wCount,
        ev4wCount: hub.vahan.ev4wCount,
        commercialEvCount: hub.vahan.commercialEvCount,
        publicChargingRatio: ratio,
        estimatedDemandKw: totalDemandKw,
      },
    });

    // 3. Ingest Physical Sites, Hardware Units & Connectors
    let districtUsableKw = 0;
    let districtUnknownKw = 0;

    for (const s of hub.sites) {
      let site = await prisma.site.findFirst({
        where: { name: s.name, districtId: district.id },
      });

      if (!site) {
        site = await prisma.site.create({
          data: {
            name: s.name,
            address: s.address,
            latitude: s.latitude,
            longitude: s.longitude,
            districtId: district.id,
            accessType: s.accessType,
          },
        });
        totalSites++;
      }

      for (const u of s.units) {
        let unit = await prisma.chargingUnit.findFirst({
          where: { siteId: site.id, modelName: u.modelName },
        });

        if (!unit) {
          unit = await prisma.chargingUnit.create({
            data: {
              siteId: site.id,
              modelName: u.modelName,
              manufacturer: u.manufacturer,
              totalRatedKw: u.totalRatedKw,
            },
          });
          totalUnits++;

          for (const c of u.connectors) {
            const connector = await prisma.connector.create({
              data: {
                unitId: unit.id,
                standard: c.standard,
                maxKw: c.maxKw,
                operationalStatus: c.operationalStatus,
                confidenceScore: c.confidenceScore,
                lastVerifiedAt: new Date(),
              },
            });
            totalConnectors++;

            if (c.operationalStatus === OperationalStatus.OPERATIONAL) {
              districtUsableKw += c.maxKw;
            } else if (c.operationalStatus === OperationalStatus.UNKNOWN) {
              districtUnknownKw += c.maxKw;
            }

            // Append SourceEvidence provenance audit log
            await prisma.sourceEvidence.create({
              data: {
                connectorId: connector.id,
                sourceProvider: SourceProvider.BEE_EV_YATRA,
                observedAt: new Date(),
                conflictStatus: 'MATCH',
                rawPayload: {
                  manufacturer: u.manufacturer,
                  ratedPowerKw: c.maxKw,
                  standard: c.standard,
                  registryAuditDate: new Date().toISOString(),
                },
              },
            });
          }
        }
      }
    }

    // 4. Pre-compute Baseline Gap Report & Scenarios
    const deficitKw = Number(Math.max(0, totalDemandKw - districtUsableKw).toFixed(2));
    const deficitRatio = districtUsableKw > 0
      ? Number((totalDemandKw / districtUsableKw).toFixed(2))
      : totalDemandKw > 0 ? 99.0 : 0.0;

    const scenariosData = [
      { type: ScenarioType.LOW, growth: 15 },
      { type: ScenarioType.BASELINE, growth: 35 },
      { type: ScenarioType.HIGH, growth: 75 },
    ].map((sc) => {
      const projDemand = Number((totalDemandKw * (1 + sc.growth / 100)).toFixed(2));
      const projDeficit = Number(Math.max(0, projDemand - districtUsableKw).toFixed(2));
      const ports = projDeficit > 0 ? Math.ceil(projDeficit / 30) : 0;
      return {
        scenarioType: sc.type,
        projectedEvGrowthPercent: sc.growth,
        additionalPortsRequired: ports,
        capitalInvestmentEst: ports * 600000,
      };
    });

    await prisma.gapReport.create({
      data: {
        districtId: district.id,
        demandKw: totalDemandKw,
        usableCapacityKw: districtUsableKw,
        unknownCapacityKw: districtUnknownKw,
        deficitKw,
        priorityRank: 1,
        explanation: `District ${district.name} evaluated with ${districtUsableKw} kW usable operational power vs ${totalDemandKw} kW fleet demand (${deficitRatio}x oversubscription).`,
        confidenceCaveat: `Usable power strictly isolates unverified/unknown telemetry from national registry.`,
        scenarios: {
          create: scenariosData,
        },
      },
    });

    console.log(`✅ Seeded: ${hub.name} (${hub.state}) — Demand: ${totalDemandKw} kW | Usable: ${districtUsableKw} kW`);
  }

  console.log('\n🎉 Ingestion Complete!');
  console.log(`📊 Total Districts Seeded: ${totalDistricts}`);
  console.log(`⚡ Total Verified Sites: ${totalSites}`);
  console.log(`🔌 Total Hardware Units: ${totalUnits}`);
  console.log(`🔋 Total Connectors & Audit Logs: ${totalConnectors}`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
