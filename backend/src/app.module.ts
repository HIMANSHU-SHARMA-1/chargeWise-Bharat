import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DataSourcesModule } from './modules/data-sources/data-sources.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { InventoryModule } from './modules/inventory/inventory.module.js';
import { CapacityModule } from './modules/capacity/capacity.module.js';

@Module({
  imports: [DataSourcesModule, PrismaModule, InventoryModule, CapacityModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
