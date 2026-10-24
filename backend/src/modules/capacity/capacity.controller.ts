import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CapacityService } from './capacity.service.js';
import { EstimateDemandDto } from './dto/estimate-demand.dto.js';

@Controller('capacity')
export class CapacityController {
    constructor(private readonly capacityService:CapacityService){}

    @Get('/district/:districtId')
    getDistrictCapacity(@Param('districtId') districtId:string){
        return this.capacityService.getDistrictCapacity(districtId)
    }

    @Post('demand')
    estimateDemand(@Body() dto:EstimateDemandDto){
        return this.capacityService.estimateAndSaveDemand(dto)
    }

    @Get('gap/:districtId')
    getDistrictGap(@Param('districtId') districtId:string){
        return this.capacityService.getDistrictGap(districtId)
    }
}
