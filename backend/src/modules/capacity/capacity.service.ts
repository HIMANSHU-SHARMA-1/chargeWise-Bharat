import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { OperationalStatus, ScenarioType } from '@prisma/client';
import { EstimateDemandDto } from './dto/estimate-demand.dto.js';
import { ForecastScenarioDto } from './dto/forecast-scenario.dto.js';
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

    //helper: formats numbers into Indian Lakhs ans crores

    private formatInr(amount:number):string{
        if(amount >= 10000000){
            return `${(amount/10000000).toFixed(2)} Crores`
        }else if(amount>-100000){
            return `${(amount/100000).toFixed(2)} Lakhs`
        }
        return `${amount.toLocaleString('en-IN')}` //Indian system groups the first 3 digits, and then every 2 digits thereafter (thousands, lakhs, crores)
    }

    // 4. Scenario Forecasting Engine (Low +15%, Baseline +35%, High +75%) & Capex Modeling(CapEx Modeling is the algorithm that converts missing physical chargers into estimated financial budgets in ₹ (INR))
    //Future EV growth is uncertain. The scenario engine forecasts three possible futures:
// 1.Low Scenario (+15% EV adoption):// CapEx Required: ~₹1.2 Crore.
// 2.Baseline Scenario (+35% EV adoption):// CapEx Required: ~₹3.1 Crore.
// 3.High Scenario (+75% EV adoption):// CapEx Required: ~₹7.5 Crore.
    async generateDistrictScenarios(dto:ForecastScenarioDto){
        const gap = await this.getDistrictGap(dto.districtId)

        const lowGrowth = dto.lowGrowthPercent??15
        const baselineGrowth = dto.baselineGrowthPercent??35
        const highGrowth = dto.highGrowthPercent??75
        const costPerPort = dto.costPerPortInr??600000

        const scenariosConfig = [
            {type:ScenarioType.LOW, growth:lowGrowth},
            {type:ScenarioType.BASELINE, growth:baselineGrowth},
            {type:ScenarioType.HIGH, growth:highGrowth}
        ]

        const calculatedScenarios = scenariosConfig.map((sc)=>{
            const projectedDemandKw = Number((gap.demandKw*(1+sc.growth/100)).toFixed(2)) //cal future power demand: Increases the current EV power demand by the scenario's percentage growth.
            const projectedDeficitKw = Number(Math.max(0,projectedDemandKw - gap.usableCapacityKw).toFixed(2)) //cal Future Shortfall (Deficit):Subtracts existing working power (gap.usableCapacityKw) from future demand to find how much power the city is missing.
            const additionalPortsRequired = projectedDeficitKw>0?Math.ceil(projectedDeficitKw/30):0 //Figures out how many physical charging guns/cables must be built.It assumes an industry average of 30 kW per charging gun
            const capitalInvestmentEst = additionalPortsRequired*costPerPort
            
            return {
                scenarioType:sc.type,
                growthPercent:sc.growth,
                projectedDemandKw, 
                projectedDeficitKw,
                additionalPortsRequired,
                capitalInvestmentEst,
                capitalInvestmentFormatted:this.formatInr(capitalInvestmentEst)
            }
        })

        const baselineScenario = calculatedScenarios[1]
        const explanation = `District ${gap.districtName} currently has ${gap.usableCapacityKw}Kw usable capacity against ${gap.demandKw}Kw demand (${gap.deficitRatio}x oversubscription).
        Under Baseline (+${baselineGrowth}%) adoption, demand rises to ${baselineScenario.projectedDemandKw} Kw, requiring ${baselineScenario.additionalPortsRequired} new fast DC ports.`


        const confidenceCaveat = `Based on telemetry reliabilty of ${(gap.telemetryReliability*100).toFixed(0)}%.${gap.unknownTelemetryKw}Kw of unverified hardware is excluded from usable supply.`

        //Persist to gap_reports and scenario_forcasts tables for auditing & reporting

        const savedReport = await this.prisma.gapReport.create({
            data:{
                districtId:dto.districtId,
                demandKw:gap.demandKw,
                usableCapacityKw:gap.usableCapacityKw,
                unknownCapacityKw:gap.unknownTelemetryKw,
                deficitKw:gap.deficitKw,
                priorityRank:1,
                explanation,
                confidenceCaveat,
                scenarios:{
                    create:calculatedScenarios.map((sc)=>({
                        scenarioType:sc.scenarioType,
                        projectedEvGrowthPercent:sc.growthPercent,
                        additionalPortsRequired:sc.additionalPortsRequired,
                        capitalInvestmentEst:sc.capitalInvestmentEst,
                    }))
                }
            },
            include:{
                scenarios:true
            }
        })
        return {
            reportId:savedReport.id,
            districtId:gap.districtId,
            districtName:gap.districtName,
            state:gap.state,
            baselineStatus:{
                demandKw:gap.demandKw,
                usableCapacityKw:gap.usableCapacityKw,
                unknownTelemetryKw:gap.unknownTelemetryKw,
                deficitKw:gap.deficitKw,
                deficitRatio:gap.deficitRatio,
                gapSeverity:gap.gapSeverity,
                activePorts:gap.activePorts,
                telemetryReliabilty:gap.telemetryReliability
            },
            explanation,
            confidenceCaveat,
            scenarios: calculatedScenarios,
            methodology:{
                hardwareStandard:'30Kw fast DC Charging Gun',
                assumedCapexPerPort:this.formatInr(costPerPort),
                investmentformula:'Additional Ports x Unit Capex (hardware, grid step-down & Civil works)'
             }
        }
    }


    //5. multi district Ranked deficit & prioritization engine
    async getRankedDistrictsGap(stateFilter?:string){
        const whereClause = stateFilter?{state:{
            equals:stateFilter,mode:'insensitive' as const 
        }}:{}

        const districts = await this.prisma.district.findMany({
            where:whereClause,
            include:{
                sites:{
                    include:{
                        units:{
                            include:{
                                connectors:true
                            }
                        }
                    }
                },
                demands:{
                    orderBy:{recordedDate: 'desc'},
                    take:1
                }
            }
        })

        if(districts.length === 0){
            return{
                totaldistrictsEvaluated:0,
                state:stateFilter??'All States',
                rankings:[],
                message:stateFilter?`No districts found for state:${stateFilter}`:'no districts found',
            }
        }

        const evaluatedDistricts = districts.map((district)=>{
            let usableOperationalKW = 0;
            let unknownTelemetryKw = 0;
            let operationalPorts = 0;
            let unknownPorts = 0;
            let unavailablePorts = 0;

            for(const site of district.sites){
                for(const unit of site.units){
                    for (const conn of unit.connectors){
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

            const latestDemand = district.demands[0]
            const demandKw = latestDemand?latestDemand.estimatedDemandKw:0 //If a new district was just created use its estimated demand and if it has no VAHAN demand records yet fall back to 0 instead of undefined,
            const deficitKw = Number((demandKw-usableOperationalKW).toFixed(2))
            const deficitRatio = usableOperationalKW>0?Number((demandKw/usableOperationalKW).toFixed(2)):demandKw > 0 ? 99.0 : 0.0 //99 a critical point that forces the district to top priority list and if no ev and chargers installed sets the ratio to 0
            const totalPorts = operationalPorts + unknownPorts + unavailablePorts
            const reliabilty = operationalPorts + unknownPorts > 0 ? Number((operationalPorts/(operationalPorts+unknownPorts)).toFixed(2)):0.0
            let gapSeverity = 'BALANCED'
            if(deficitRatio > 2.0 || (demandKw > 50 && usableOperationalKW === 0)){
                gapSeverity = 'CRITICAL_DEFICIT'
            }else if(deficitRatio > 1.0){
                gapSeverity = 'MODERATE_DEFICIT'
            }else if(deficitRatio < 0.5 && usableOperationalKW > 0){
                gapSeverity = 'SURPLUS'
            }
            const urgencyScore = Number(((Math.max(0,deficitKw))*Math.min(deficitRatio,50)).toFixed(2))

            return {
                districtId:district.id,
                districtName:district.name,
                state:district.state,
                totalSites:district.sites.length,
                totalPorts,
                operationalPorts,
                unknownPorts,
                unavailablePorts,
                usableCapacityKw:usableOperationalKW,
                unknownTelemetryKw,
                demandKw,
                deficitKw,
                deficitRatio,
                gapSeverity,
                urgencyScore,
                telemetryReliablity:reliabilty,
                recommendedImmediatePorts:deficitKw>0?Math.ceil(deficitKw/30):0
            }
        })

        //sorting in descending: highest urgency score and deficitKw first

        evaluatedDistricts.sort((a,b)=>b.urgencyScore - a.urgencyScore || b.deficitKw - a.deficitKw)

        //Assign rankings with explaination and confidence caveat

        const rankings  = evaluatedDistricts.map((item,index)=>{
            const rank = index +1;
            let explaination = ''
            if (item.gapSeverity === 'CRITICAL_DEFICIT'){
                explaination = `Priority #${rank}: Extreme deficit of ${item.deficitKw} Kw (${item.deficitRatio} x oversubscribed). High urgency for fast DC kiosk installation.`
            }else if(item.gapSeverity === 'MODERATE_DEFICIT'){
                explaination = `Priority #${rank}: Moderate deficit of ${item.deficitKw} Kw (${item.deficitRatio} x ratio). Targeted capacity upgrades recommended.`
            }else{
                explaination = `Priority #${rank}: Adequate capacity with ${item.usableCapacityKw} kW operational against ${item.demandKw} kW demand.`
            }

            let confidenceCaveat = '';
            if(item.telemetryReliablity>0.8){
                explaination += 'High confidence telemetry'
                confidenceCaveat = `High confidence ${(item.telemetryReliablity*100).toFixed(0)}% verified live telemetry.`
            }else if(item.telemetryReliablity>=0.5){
                confidenceCaveat = `Moderate confidence: ${(item.telemetryReliablity*100).toFixed(0)}% verified. ${item.unknownTelemetryKw} Kw unverified capacity excluded.`
            }
            else{
                confidenceCaveat = `low confidence High telemetry uncertainty (${(item.telemetryReliablity*100).toFixed(0)}% verified.) Field validation required before sanctioning funds.`
            }
            return {
                rank,
                ...item,
                explaination,
                confidenceCaveat
            }
        })
        return {
            totalDistrictsEvaluated:rankings.length,
            state:stateFilter?? 'All States',
            rankings,
            methodology:'Districts ranked by urgency index = Deficit (Kw) x min(Deficit Ratio, 50),strictly isolating unverified telemetry.'
        }
    }

}
