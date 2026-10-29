import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { InventoryService } from './inventory.service.js';
import { CreateSiteDto } from './dto/create-site.dto.js';
import { OperationalStatus } from '@prisma/client';
import { UpdateConnectorStatusDto } from './dto/update-connector-status.dto.js';
import { ApiOperation,ApiQuery,ApiTags } from '@nestjs/swagger';


@ApiTags('Hardware Inventory & Evidence')
@Controller('sites')
export class InventoryController {
    constructor(private readonly inventoryService:InventoryService){}

    @Post()
    @ApiOperation({summary: 'Register a new charging site with nested units and connectors'})
    createSite(@Body() dto:CreateSiteDto){
        return this.inventoryService.createSite(dto)
    }

    @Get()
    @ApiOperation({summary: 'Find all charging sites with optional districts and operational status filtering'})
    @ApiQuery({name:'districtId',required:false,description:'Filter by District UUID'})
    @ApiQuery({ name: 'status', required: false, enum: OperationalStatus, description: 'Filter by connector status' })
    findAll(
        @Query('districtId') districtId?:string,
        @Query('status') status?:OperationalStatus){
            return this.inventoryService.findAllSites(districtId,status)
        }

    @Get(':id')
    @ApiOperation({summary:'Retrieve full 3-teir site heirarchy with recent telemetry audit logs'})
    findById(@Param('id') id:string){
        return this.inventoryService.FindSiteById(id)
    }

    @Patch('connector/:id/status')
    @ApiOperation({summary: 'Atomically update connector status and append a SourceEvidence audit record',})
    updateConnectorStatus(
        @Param('id') id:string,
        @Body() dto:UpdateConnectorStatusDto){
            return this.inventoryService.updateConnectorStatus(id, dto)
        }
}
