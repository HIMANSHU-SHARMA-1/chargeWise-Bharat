import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { OperationalStatus } from '@prisma/client';
import { EstimateDemandDto } from './dto/estimate-demand.dto.js';

@Injectable()
export class CapacityService {
    constructor(private readonly prisma:PrismaService){}

    // 1. cal REAL usable capacity vs unknown capacity telemetry in a district

    async getDistrictCapacity(districtId:string){
        const district = await this.prisma.district.findUnique({
            where:{id: districtId,},
            include:{
                sites:{
                    include:{
                        units:{
                            include:{
                                connectors:true
                            }
                        }
                    }
                }
            }
        })

        if(!district) throw new NotFoundException(`District with ID:${districtId} not found`)
        

            //usable capacity engine

            let usableOperationalKW = 0; //The true, dependable electrical power currently delivering energy to EVs in the region.
            let unknownTelemetryKw = 0  //Capacity under uncertainty. Power that might be there, but cannot be banked on for infrastructure planning without verification.
            let operationalPorts = 0 //Active charging guns confirmed ready to charge vehicles right now.
            let unknownPorts = 0 //Guns that physically exist on registries, but have missing, stale, or no telemetry.
            let unavailablePorts = 0 //Guns confirmed offline, faulted, broken, or under maintenance.

            for(const site of district.sites){
                for(const unit of site.units){
                    for(const conn of unit.connectors){
                        if(conn.operationalStatus === OperationalStatus.OPERATIONAL){
                            usableOperationalKW += conn.maxKw
                            operationalPorts++
                        }else if(conn.operationalStatus === OperationalStatus.UNKNOWN){
                            unknownTelemetryKw+= conn.maxKw
                            unknownPorts++
                        }else if(conn.operationalStatus === OperationalStatus.UNAVAILABLE){
                            unavailablePorts++
                        }
                    }
                }
            }
            return {
                districtId:district.id,
                districtName:district.name,
                state:district.state,
                totalSites:district.sites.length,
                usableOperationalKW,
                unknownTelemetryKw,
                totalInstalledCapacityKw:usableOperationalKW+unknownTelemetryKw,
                portBreakdown:{
                    operationalPorts,
                    unknownPorts,
                    unavailablePorts,
                    totalPorts: operationalPorts+unknownPorts+unavailablePorts
                },
                telemetryReliabilityScore:
                    operationalPorts + unknownPorts > 0
                        ? Number((operationalPorts / (operationalPorts + unknownPorts)).toFixed(2))
                        : 0,
            }
    }

    // 2. VAHAN-weighted EV Demand Estimation formula
    async estimateAndSaveDemand(dto:EstimateDemandDto){
        const district = await this.prisma.district.findUnique({
            where:{id:dto.districtId}
        })
        if(!district) throw new NotFoundException(`District ${dto.districtId} not found`)

            const ratio = dto.publicChargingRatio ??0.20 //20% defalut public charging reliance

            // Specific Power Demands per vehicle category based on Indian charging norms:
    // 2W: 0.5 kW avg public draw (most charge slow at home, small 2-3 kWh pack)
    // 3W: 3.0 kW avg draw (heavy commercial e-rickshaws/autos, daily top-ups)
    // 4W: 15.0 kW avg draw (mix of 7.4kW AC and 30-60kW DC fast charging)
    // Commercial / Bus: 40.0 kW avg draw (fleet commercial depots)

    const demandKw2w = dto.ev2wcount*ratio*0.5;
    const demandKw3w = dto.ev3wcount*ratio*3.0;
    const demandKw4w = dto.ev4wcount*ratio*15.0;
    const demandkwCommercial = dto.commercialEvCount*ratio*40.0;

    const totalEstimatedDemandKw = Number((demandKw2w + demandKw3w+demandKw4w+demandkwCommercial).toFixed(2))

    //Save cal into the vahanDemand table for auditable history

    const savedDemand = await this.prisma.vahanDemand.create({
        data:{
            districtId:dto.districtId,
            ev2wCount:dto.ev2wcount,
            ev3wCount:dto.ev3wcount,
            ev4wCount:dto.ev4wcount,
            commercialEvCount:dto.commercialEvCount,
            publicChargingRatio:ratio,
            estimatedDemandKw:totalEstimatedDemandKw,
        }
    })
    return {
        ...savedDemand,
        categoryDemandBreakdownKw:{
            ev2w:Number(demandKw2w.toFixed(2)),
            ev3w:Number(demandKw3w.toFixed(2)),
            ev4w:Number(demandKw4w.toFixed(2)),
            commercial:Number(demandkwCommercial.toFixed(2))  
        }
    }
    }

    // 3. side by side usable Capacity vs demand Gap
    async getDistrictGap(districtId:string){
        const capacity = await this.getDistrictCapacity(districtId)

        // 3.1 get latest vahan demand report
        const latestDemand = await this.prisma.vahanDemand.findFirst({
            where:{districtId},
            orderBy:{recordedDate: 'desc',}
        })

        const demandKw = latestDemand?latestDemand.estimatedDemandKw:0
        const usableKw = capacity.usableOperationalKW
        const deficitKw = Number((demandKw - usableKw).toFixed(2))

        //deficit Ratio = demand/ usable capacity
        const deficitRatio = usableKw > 0?Number((demandKw/usableKw).toFixed(2)):demandKw>0? 99.0:0.0

        let gapSeverity = 'BALANCED'
        if(deficitRatio > 2.0 || (demandKw>50 && usableKw ===0)){
            gapSeverity = 'CRITICAL_DEFICIT'
        }else if(deficitRatio >1.0){
            gapSeverity = 'MODERATE_DEFICIT'
        }else if(deficitRatio<0.5 && usableKw>0){
            gapSeverity = 'SURPLUS'
        }
        return {
            districtId,
            districtName:capacity.districtName,
            state:capacity.state,
            demandKw,
            usableCapacityKw:usableKw,
            unknownTelemetryKw:capacity.unknownTelemetryKw,
            deficitKw,
            deficitRatio,
            gapSeverity,
            activePorts:capacity.portBreakdown.operationalPorts,
            recommendedImmediatePorts:deficitKw>0?Math.ceil(deficitKw/30):0, //assuming 30kw fast DC standard
            telemetryReliability: capacity.telemetryReliabilityScore,
            methodologyNote:'Usable Capacity strictly isolates unverified/unknown telemetry. Demand accounts for VAHAN vehicle mix weightings'
        }

    }

}
