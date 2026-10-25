import { IsNumber, IsOptional, IsUUID, Min } from 'class-validator';


//this validates the input payload when a planner or government requests adoption scenario forecasts
//Future EV growth is uncertain. The scenario engine forecasts three possible futures:
// 1.Low Scenario (+15% EV adoption):
// Modest EV sales.
// Deficit: +10 fast chargers.
// CapEx Required: ~₹1.2 Crore.
// 2.Baseline Scenario (+35% EV adoption):
// Expected market trajectory.
// Deficit: +25 fast chargers.
// CapEx Required: ~₹3.1 Crore.
// 3.High Scenario (+75% EV adoption):
// Aggressive subsidy push and mass EV adoption.
// Deficit: +60 fast chargers.
// CapEx Required: ~₹7.5 Crore.
export class ForecastScenarioDto{

    @IsUUID('4',{message:'districtId must be valid UUID'})
    districtId:string

    @IsOptional()
    @IsNumber()
    @Min(0,{message:'lowGrowthPercent cannot be negative'})
    lowGrowthPercent?:number = 15 //+15% Low ev fleet growth

    @IsOptional()
    @IsNumber()
    @Min(0,{message:'baselineGrowthPercent cannot be negative'})
    baselineGrowthPercent:number = 35 // +35% Baseline Ev fleet growth

    @IsOptional()
    @IsNumber()
    @Min(0,{message:'highGrowthPercent cannot be negative'})
    highGrowthPercent?:number =75 //75% high EV fleet growth

    @IsOptional()
    @IsNumber()
    @Min(100000,{message:'costPerPortInr must be at least ₹1,00,000'})
    costPerPortInr?:number = 600000 // ₹600000 per 30kw fast DC port (12lakhs per dual gun kiosk)
}