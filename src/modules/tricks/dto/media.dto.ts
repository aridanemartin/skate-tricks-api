import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  IsUrl,
  IsUUID,
  MaxLength,
  Min,
} from 'class-validator';
import { MediaFormat, MediaKind } from '../../../common/types';

export class CreateMediaAssetDto {
  @ApiProperty({ enum: ['trick', 'skater', 'source'] })
  @IsEnum(['trick', 'skater', 'source'])
  ownerType: 'trick' | 'skater' | 'source';

  @ApiProperty()
  @IsUUID('4')
  ownerId: string;

  @ApiProperty({ enum: MediaKind })
  @IsEnum(MediaKind)
  kind: MediaKind;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  alt: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(500)
  caption?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(200)
  credit?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(500)
  license?: string;
}

export class CreateMediaVariantDto {
  @ApiProperty()
  @IsUUID('4')
  mediaAssetId: string;

  @ApiProperty({ enum: MediaFormat })
  @IsEnum(MediaFormat)
  format: MediaFormat;

  @ApiProperty()
  @IsUrl()
  url: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @IsPositive()
  width?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @IsPositive()
  height?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @Min(0)
  durationMs?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @IsPositive()
  sizeBytes?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  hash?: string;

  @ApiProperty()
  @IsBoolean()
  isDefault: boolean;
}
