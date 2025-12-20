import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import type { Skater } from '../../common/types/entities';
import type { CreateSkaterDto, SkaterQueryDto, UpdateSkaterDto } from './dto';
import type { SkatersService } from './skaters.service';

@ApiTags('Skaters')
@Controller('skaters')
export class SkatersController {
  constructor(private readonly _skatersService: SkatersService) {}

  @Get()
  @ApiOperation({ summary: 'Get all skaters with search and pagination' })
  @ApiOkResponse({ description: 'Returns paginated list of skaters' })
  findAll(@Query() query: SkaterQueryDto) {
    return this._skatersService.findAll(query);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get a skater by slug' })
  @ApiOkResponse({ description: 'Returns a single skater' })
  findBySlug(@Param('slug') slug: string): Promise<Skater> {
    return this._skatersService.findBySlug(slug);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new skater' })
  @ApiCreatedResponse({ description: 'Skater created successfully' })
  create(@Body() createSkaterDto: CreateSkaterDto): Promise<Skater> {
    return this._skatersService.create(createSkaterDto);
  }

  @Patch(':slug')
  @ApiOperation({ summary: 'Update a skater' })
  @ApiOkResponse({ description: 'Skater updated successfully' })
  update(@Param('slug') slug: string, @Body() updateSkaterDto: UpdateSkaterDto): Promise<Skater> {
    return this._skatersService.update(slug, updateSkaterDto);
  }

  @Delete(':slug')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a skater' })
  @ApiNoContentResponse({ description: 'Skater deleted successfully' })
  delete(@Param('slug') slug: string): Promise<void> {
    return this._skatersService.delete(slug);
  }
}
