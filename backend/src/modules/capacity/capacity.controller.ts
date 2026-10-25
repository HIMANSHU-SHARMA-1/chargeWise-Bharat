import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CapacityService } from './capacity.service.js';
import { EstimateDemandDto } from './dto/estimate-demand.dto.js';
import { ForecastScenarioDto } from './dto/forecast-scenario.dto.js';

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
    @Get('gap/ranked')
    getRankedDistrictsGap(@Query('state') state?:string){
        return this.capacityService.getRankedDistrictsGap(state)
    }

    @Get('gap/:districtId')
    getDistrictGap(@Param('districtId') districtId:string){
        return this.capacityService.getDistrictGap(districtId)
    }

    @Post('scenarios')
    generateScenarios(@Body() dto:ForecastScenarioDto){
        return this.capacityService.generateDistrictScenarios(dto)
    }
}
