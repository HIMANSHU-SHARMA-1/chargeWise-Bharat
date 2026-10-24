import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { InventoryService } from './inventory.service.js';
import { CreateSiteDto } from './dto/create-site.dto.js';
import { OperationalStatus } from '@prisma/client';
import { UpdateConnectorStatusDto } from './dto/update-connector-status.dto.js';

@Controller('sites')
export class InventoryController {
    constructor(private readonly inventoryService:InventoryService){}

    @Post()
    createSite(@Body() dto:CreateSiteDto){
        return this.inventoryService.createSite(dto)
    }

    @Get()
    findAll(
        @Query('districtId') districtId?:string,
        @Query('status') status?:OperationalStatus){
            return this.inventoryService.findAllSites(districtId,status)
        }

    @Get(':id')
    findById(@Param('id') id:string){
        return this.inventoryService.FindSiteById(id)
    }

    @Patch('connector/:id/status')
    updateConnectorStatus(
        @Param('id') id:string,
        @Body() dto:UpdateConnectorStatusDto){
            return this.inventoryService.updateConnectorStatus(id, dto)
        }
}
