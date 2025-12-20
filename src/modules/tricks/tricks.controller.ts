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
import type { Trick } from '../../common/types/entities';
import type { CreateTrickDto, TrickQueryDto, UpdateTrickDto } from './dto';
import type { TricksService } from './tricks.service';

@ApiTags('Tricks')
@Controller('tricks')
export class TricksController {
  constructor(private readonly _tricksService: TricksService) {}

  @Get()
  @ApiOperation({ summary: 'Get all tricks with filtering and pagination' })
  @ApiOkResponse({ description: 'Returns paginated list of tricks' })
  findAll(@Query() query: TrickQueryDto) {
    return this._tricksService.findAll(query);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get a trick by slug' })
  @ApiOkResponse({ description: 'Returns a single trick' })
  findBySlug(@Param('slug') slug: string): Promise<Trick> {
    return this._tricksService.findBySlug(slug);
  }

  @Get(':slug/media')
  @ApiOperation({ summary: 'Get all media assets for a trick' })
  @ApiOkResponse({ description: 'Returns all media assets for the trick' })
  findMedia(@Param('slug') slug: string) {
    return this._tricksService.findMediaByTrickSlug(slug);
  }

  @Get(':slug/provenance')
  @ApiOperation({ summary: 'Get provenance claims for a trick' })
  @ApiOkResponse({ description: 'Returns all provenance claims for the trick' })
  findProvenance(@Param('slug') slug: string) {
    return this._tricksService.findProvenanceByTrickSlug(slug);
  }

  @Get(':slug/tutorials')
  @ApiOperation({ summary: 'Get tutorial links for a trick' })
  @ApiOkResponse({ description: 'Returns all tutorial links for the trick' })
  findTutorials(@Param('slug') slug: string) {
    return this._tricksService.findTutorialsByTrickSlug(slug);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new trick' })
  @ApiCreatedResponse({ description: 'Trick created successfully' })
  create(@Body() createTrickDto: CreateTrickDto): Promise<Trick> {
    return this._tricksService.create(createTrickDto);
  }

  @Patch(':slug')
  @ApiOperation({ summary: 'Update a trick' })
  @ApiOkResponse({ description: 'Trick updated successfully' })
  update(@Param('slug') slug: string, @Body() updateTrickDto: UpdateTrickDto): Promise<Trick> {
    return this._tricksService.update(slug, updateTrickDto);
  }

  @Delete(':slug')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a trick' })
  @ApiNoContentResponse({ description: 'Trick deleted successfully' })
  delete(@Param('slug') slug: string): Promise<void> {
    return this._tricksService.delete(slug);
  }
}
