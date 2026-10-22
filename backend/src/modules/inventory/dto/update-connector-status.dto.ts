import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { OperationalStatus, SourceProvider } from '@prisma/client';

export class UpdateConnectorStatusDto {
  @IsEnum(OperationalStatus)
  status: OperationalStatus;

  @IsEnum(SourceProvider)
  sourceProvider: SourceProvider;

  @IsOptional()
  @IsNumber()
  confidenceScore?: number;

  @IsOptional()
  @IsString()
  conflictStatus?: string; //"MATCH", "MISMATCH_STATUS", "DISPUTED"

  @IsOptional()
  rawPayload?: any; // JSON evidence payload
}