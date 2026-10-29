import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
// It takes raw registered vehicle figures directly from the Ministry's VAHAN db and validates that counts cannot be negative.

export class EstimateDemandDto{

    @ApiProperty({
        description: 'District UUID for which VAHAN vehicle counts apply',
        example: '6cd09327-913a-4b83-a790-0ec421aabcc2',
      })
    @IsString()
    @IsNotEmpty()
    districtId:string

    @ApiProperty({
        description: 'Total registered Electric 2-Wheelers (0.5 kW avg public draw)',
        example: 12000,
      })
    @IsNumber()
    @Min(0)
    ev2wcount:number //2wheeler

    @ApiProperty({
        description: 'Total registered Electric 3-Wheelers (3.0 kW avg public draw)',
        example: 3500,
      })
    @IsNumber()
    @Min(0)
    ev3wcount:number //3wheeler
    
    @ApiProperty({
        description: 'Total registered Electric 4-Wheelers (15.0 kW avg public draw)',
        example: 1800,
      })
    @IsNumber()
    @Min(0)
    ev4wcount:number //4wheeler

    @ApiProperty({
        description: 'Total registered Commercial EVs / Buses (40.0 kW avg public draw)',
        example: 150,
      })
    @IsNumber()
    @Min(0)
    commercialEvCount:number

    @ApiPropertyOptional({
        description: 'Assumed fraction of EV fleet relying on public charging infrastructure',
        example: 0.20,
        default: 0.20,
      })
    @IsOptional()
    @IsNumber()
    @Min(0.01)
    publicChargingRatio?:number //defalut 0.20 (20% of the fleet charging at public stations)


}