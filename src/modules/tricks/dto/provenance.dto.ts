import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';
import { Confidence, DatePrecision, ProvenanceType } from '../../../common/types';

export class CreateProvenanceClaimDto {
  @ApiProperty()
  @IsUUID('4')
  trickId: string;

  @ApiProperty({ enum: ProvenanceType })
  @IsEnum(ProvenanceType)
  type: ProvenanceType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  date?: string;

  @ApiProperty({ enum: DatePrecision })
  @IsEnum(DatePrecision)
  datePrecision: DatePrecision;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID('4')
  skaterId?: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  description: string;

  @ApiProperty({ enum: Confidence })
  @IsEnum(Confidence)
  confidence: Confidence;

  @ApiProperty()
  @IsUUID('4')
  sourceId: string;
}

export class UpdateProvenanceClaimDto {
  @ApiPropertyOptional({ enum: ProvenanceType })
  @IsOptional()
  @IsEnum(ProvenanceType)
  type?: ProvenanceType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  date?: string;

  @ApiPropertyOptional({ enum: DatePrecision })
  @IsOptional()
  @IsEnum(DatePrecision)
  datePrecision?: DatePrecision;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID('4')
  skaterId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @ApiPropertyOptional({ enum: Confidence })
  @IsOptional()
  @IsEnum(Confidence)
  confidence?: Confidence;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID('4')
  sourceId?: string;
}
