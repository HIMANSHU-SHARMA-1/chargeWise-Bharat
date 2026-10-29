import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder,SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule); 
  app.setGlobalPrefix('api')
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    })
  )

  //open api/swagger documentation configuration

  const config = new DocumentBuilder().setTitle('ChargeWise-Bharat API').setDescription('EV Infrastructure Gap Intelligence & Planning Platform for India (IIT Hackathon).\n' +
      'An auditable decision-support API for government bodies (BEE, Transport Depts), CPOs, and infrastructure investors.').setVersion('1.0')
      .addTag('Hardware Inventory & Evidence', '3-Tier Station/Unit/Connector management with audit provenance').addTag('Capacity, Demand & Gap Intelligence', 'Usable capacity isolation, VAHAN demand modeling, deficit ranking & scenario projections').build()

      const document = SwaggerModule.createDocument(app, config)
      SwaggerModule.setup('api/docs', app, document)

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
