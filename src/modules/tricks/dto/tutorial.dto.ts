import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
  MaxLength,
} from 'class-validator';
import { TutorialLevel, TutorialPlatform } from '../../../common/types';

export class CreateTutorialLinkDto {
  @ApiProperty()
  @IsUUID('4')
  trickId: string;

  @ApiProperty({ enum: TutorialPlatform })
  @IsEnum(TutorialPlatform)
  platform: TutorialPlatform;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title: string;

  @ApiProperty()
  @IsUrl()
  url: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(10)
  language?: string;

  @ApiProperty({ enum: TutorialLevel })
  @IsEnum(TutorialLevel)
  level: TutorialLevel;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID('4')
  createdBySkaterId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID('4')
  sourceId?: string;
}

export class UpdateTutorialLinkDto {
  @ApiPropertyOptional({ enum: TutorialPlatform })
  @IsOptional()
  @IsEnum(TutorialPlatform)
  platform?: TutorialPlatform;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(200)
  title?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUrl()
  url?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(10)
  language?: string;

  @ApiPropertyOptional({ enum: TutorialLevel })
  @IsOptional()
  @IsEnum(TutorialLevel)
  level?: TutorialLevel;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID('4')
  createdBySkaterId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID('4')
  sourceId?: string;
}
