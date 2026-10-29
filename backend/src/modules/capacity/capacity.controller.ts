import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CapacityService } from './capacity.service.js';
import { EstimateDemandDto } from './dto/estimate-demand.dto.js';
import { ForecastScenarioDto } from './dto/forecast-scenario.dto.js';
import { ApiOperation,ApiQuery,ApiTags } from '@nestjs/swagger';


@ApiTags('Capacity, Demand & Gap Intelligence')
@Controller('capacity')
export class CapacityController {
    constructor(private readonly capacityService:CapacityService){}

    @Get('/district/:districtId')
    @ApiOperation({summary: 'Calculate usable operational capacity vs unknown/verified telemetry in a district'})
    getDistrictCapacity(@Param('districtId') districtId:string){
        return this.capacityService.getDistrictCapacity(districtId)
    }

    @Post('demand')
    @ApiOperation({summary:'Calculate and persist VAHAN-weighed EV fleet peak power demand'})
    estimateDemand(@Body() dto:EstimateDemandDto){
        return this.capacityService.estimateAndSaveDemand(dto)
    }
    @Get('gap/ranked')
    @ApiOperation({summary:'Multi-district priority ranking sorted by deficit urgency with explainablity'})
    @ApiQuery({name: 'state',required: false,description: 'Optionl state filter (e.g.,Karnataka)',})
    getRankedDistrictsGap(@Query('state') state?:string){
        return this.capacityService.getRankedDistrictsGap(state)
    }

    @Get('gap/:districtId')
    @ApiOperation({summary:'Side-by-side gap analysis comparing VAHAN demand against usable capacity'})
    getDistrictGap(@Param('districtId') districtId:string){
        return this.capacityService.getDistrictGap(districtId)
    }

    @Post('scenarios')
    @ApiOperation({summary:'Forecast Low (+15%), Baseline (+35%), and (+75%) adoption scenarios with Capex in ₹'})
    generateScenarios(@Body() dto:ForecastScenarioDto){
        return this.capacityService.generateDistrictScenarios(dto)
    }
}
