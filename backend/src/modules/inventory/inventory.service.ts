import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateSiteDto } from './dto/create-site.dto.js';
import { OperationalStatus } from '@prisma/client';
import { UpdateConnectorStatusDto } from './dto/update-connector-status.dto.js';

@Injectable()
export class InventoryService {
    constructor(private readonly prisma:PrismaService){}

//Its job is to create an EV charging site in the db, 
// along with its charging units and connectors, 
// in a single nested database operation.

    async createSite(dto:CreateSiteDto){
        return this.prisma.site.create({
            data:{
                name: dto.name,
                address: dto.address,
                latitude:dto.latitude,
                longitude:dto.longitude,
                districtId:dto.districtId,
                accessType:dto.accessType ?? 'PUBLIC',
                units: {
                    create:dto.units?.map((unit)=>({
                        modelName:unit.modelName,
                        manufacturer:unit.manufacturer,
                        totalRatedKw:unit.totalRatedKw,
                        connectors: {
                            create:unit.connectors.map((c)=>({
                                standard:c.standard,
                                maxKw:c.maxKw,
                                operationalStatus:c.operationalStatus??OperationalStatus.UNKNOWN,
                                confidenceScore:c.confidenceScore??0.5
                            }))
                        },
                    }))
                },
            },
            include:{
                units:{
                    include:{
                        connectors:true
                    }
                }
            }

        })
    }
    //find all sites with optional district and operational status
    async findAllSites(districtId?: string, status?: OperationalStatus) {
        return this.prisma.site.findMany({
          where: {
            ...(districtId && { districtId }),
            ...(status && {
              units: {
                some: {
                  connectors: {
                    some: { operationalStatus: status },
                  },
                },
              },
            }),
          },
          include: {
            district: true,
            units: {
              include: {
                connectors: {
                  include: {
                    evidences: {
                      orderBy: { observedAt: 'desc' },
                      take: 1, // Most recent evidence record per connector
                    },
                  },
                },
              },
            },
          },
        });
      }
    
    //get single site hierarchy
    async FindSiteById(id:string){
        const site = await this.prisma.site.findUnique({
            where:{id},
            include:{
                district:true,
                units:{
                    include:{
                        connectors:{
                            include:{
                            evidences:{
                                orderBy:{observedAt: 'desc'},
                                take:5,
                        }
                    }
                }
            }
        }
    }
  })
        if(!site) throw new NotFoundException(`Site With ID:${id} not found`)
            return site;
    }


    //Update Status & log SourceEvidence 
    async updateConnectorStatus(connectorId: string, dto: UpdateConnectorStatusDto){
        const connector = await this.prisma.connector.findUnique({
            where:{id:connectorId}
        })
        
        if(!connector) throw new NotFoundException(`Connector With ID: ${connectorId} not found`);
        return this.prisma.$transaction(async (tx)=>{
            //1 update connector state
            const updated = await tx.connector.update({
                where:{id:connectorId},
                data:{
                    operationalStatus:dto.status,
                    ...(dto.confidenceScore !== undefined && {confidenceScore:dto.confidenceScore}),
                    lastVerifiedAt: new Date()
                }
            })
            //2 insert audit evidence log
            await tx.sourceEvidence.create({
                data:{
                    connectorId,
                    sourceProvider: dto.sourceProvider,
                    observedAt:new Date(),
                    rawPayload:dto.rawPayload,
                    conflictStatus:dto.conflictStatus??'MATCH',
                }
            })
            return updated
        })
    }

}


