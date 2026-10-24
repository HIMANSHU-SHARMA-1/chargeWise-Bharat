import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

// It takes raw registered vehicle figures directly from the Ministry's VAHAN db and validates that counts cannot be negative.

export class EstimateDemandDto{

    @IsString()
    @IsNotEmpty()
    districtId:string

    @IsNumber()
    @Min(0)
    ev2wcount:number //2wheeler

    @IsNumber()
    @Min(0)
    ev3wcount:number //3wheeler
    
    @IsNumber()
    @Min(0)
    ev4wcount:number //4wheeler

    @IsNumber()
    @Min(0)
    commercialEvCount:number

    @IsOptional()
    @IsNumber()
    @Min(0.01)
    publicChargingRatio?:number //defalut 0.20 (20% of the fleet charging at public stations)


}