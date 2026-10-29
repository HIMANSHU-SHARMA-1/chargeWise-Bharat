import { IsNumber, IsOptional, IsUUID, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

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

    @ApiProperty({
        description: 'District UUID to model adoption scenarios for',
        example: '6cd09327-913a-4b83-a790-0ec421aabcc2',
      })
    @IsUUID('4',{message:'districtId must be valid UUID'})
    districtId:string

    @ApiPropertyOptional({
        description: 'Low-adoption EV fleet growth percentage',
        example: 15,
        default: 15,
      })
    @IsOptional()
    @IsNumber()
    @Min(0,{message:'lowGrowthPercent cannot be negative'})
    lowGrowthPercent?:number = 15 //+15% Low ev fleet growth
    
    @ApiPropertyOptional({
        description:'Baseline realistic EV fleet growth percentage',
        example:35,
        default:35})
    @IsOptional()
    @IsNumber()
    @Min(0,{message:'baselineGrowthPercent cannot be negative'})
    baselineGrowthPercent:number = 35 // +35% Baseline Ev fleet growth

    @ApiPropertyOptional({
        description: 'High-adoption aggressive EV fleet growth percentage',
        example: 75,
        default: 75,
      })
    @IsOptional()
    @IsNumber()
    @Min(0,{message:'highGrowthPercent cannot be negative'})
    highGrowthPercent?:number =75 //75% high EV fleet growth

    @ApiPropertyOptional({
        description: 'Assumed capital expenditure per 30 kW fast DC port (INR)',
        example: 600000,
        default: 600000,
      })
    @IsOptional()
    @IsNumber()
    @Min(100000,{message:'costPerPortInr must be at least ₹1,00,000'})
    costPerPortInr?:number = 600000 // ₹600000 per 30kw fast DC port (12lakhs per dual gun kiosk)
}