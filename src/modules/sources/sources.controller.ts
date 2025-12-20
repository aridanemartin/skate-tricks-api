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
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import type { Source } from '../../common/types/entities';
import type { CreateSourceDto, UpdateSourceDto } from './dto';
import type { SourcesService } from './sources.service';

@ApiTags('Sources')
@Controller('sources')
export class SourcesController {
  constructor(private readonly _sourcesService: SourcesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all sources' })
  @ApiOkResponse({ description: 'Returns list of all sources' })
  findAll(): Promise<Source[]> {
    return this._sourcesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a source by ID' })
  @ApiOkResponse({ description: 'Returns a single source' })
  findById(@Param('id') id: string): Promise<Source> {
    return this._sourcesService.findById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new source' })
  @ApiCreatedResponse({ description: 'Source created successfully' })
  create(@Body() createSourceDto: CreateSourceDto): Promise<Source> {
    return this._sourcesService.create(createSourceDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a source' })
  @ApiOkResponse({ description: 'Source updated successfully' })
  update(@Param('id') id: string, @Body() updateSourceDto: UpdateSourceDto): Promise<Source> {
    return this._sourcesService.update(id, updateSourceDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a source' })
  @ApiNoContentResponse({ description: 'Source deleted successfully' })
  delete(@Param('id') id: string): Promise<void> {
    return this._sourcesService.delete(id);
  }
}
