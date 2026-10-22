import { IsString,IsNotEmpty,IsNumber,IsOptional,IsEnum,IsArray,ValidateNested, } from "class-validator";
import { Type } from "class-transformer"; //used to transform and properly validate nested objects
import { ConnectorStandard,OperationalStatus } from "@prisma/client"; //use enums to type-check the values against db schema.

export class CreateConnectorDto{
    @IsEnum(ConnectorStandard)
    standard: ConnectorStandard;

    @IsNumber()
    maxKw: number;

    @IsOptional()
    @IsEnum(OperationalStatus)
    operationalStatus?:OperationalStatus;

    @IsOptional()
    @IsNumber()
    confidenceScore?:number
}

export class CreateChargingUnitDto{

    @IsOptional()
    @IsString()
    modelName?:string;

    @IsOptional()
    @IsString()
    manufacturer?: string;

    @IsNumber()
    totalRatedKw: number

    @IsArray() //checks the incoming connectors, an array or not
    @ValidateNested({each: true,})//validate the every object inside the array
    @Type(()=>CreateConnectorDto) // transformer it converts the plain json obj in the array into instances of CreateConnectorDto class
    connectors:CreateConnectorDto[] //declared the type must be an array of objects
}

export class CreateSiteDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    address: string;
    
    @IsNumber()
    latitude: number;
    
    @IsNumber()
    longitude: number;
    
    @IsString()
    @IsNotEmpty()
    districtId: string;
    
    @IsOptional()
    @IsString()
    accessType?: string; // PUBLIC, RESTRICTED, COMMERCIAL
    
    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateChargingUnitDto)
    units?: CreateChargingUnitDto[];
  }