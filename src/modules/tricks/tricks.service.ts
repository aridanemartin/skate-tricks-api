import { randomUUID } from 'node:crypto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { PaginationResponseDto } from '../../common/dto/pagination.dto';
import { Stance } from '../../common/types';
import type { MediaAsset, ProvenanceClaim, Trick, TutorialLink } from '../../common/types/entities';
import type { CreateTrickDto, TrickQueryDto, UpdateTrickDto } from './dto';

@Injectable()
export class TricksService {
  // In-memory storage for now - replace with actual database later
  private tricks: Map<string, Trick> = new Map();

  async findAll(query: TrickQueryDto): Promise<PaginationResponseDto<Trick>> {
    const { search, category, difficulty, stance, page = 1, limit = 20 } = query;

    let filtered = Array.from(this.tricks.values());

    // Apply filters
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(
        (trick) =>
          trick.name.toLowerCase().includes(searchLower) ||
          trick.slug.toLowerCase().includes(searchLower) ||
          trick.aka.some((alias) => alias.toLowerCase().includes(searchLower)) ||
          trick.tags.some((tag) => tag.toLowerCase().includes(searchLower)),
      );
    }

    if (category) {
      filtered = filtered.filter((trick) => trick.categories.includes(category));
    }

    if (difficulty) {
      filtered = filtered.filter((trick) => trick.difficulty === difficulty);
    }

    if (stance) {
      filtered = filtered.filter((trick) => trick.stance === stance || trick.stance === Stance.Any);
    }

    // Pagination
    const total = filtered.length;
    const start = (page - 1) * limit;
    const end = start + limit;
    const data = filtered.slice(start, end);

    return new PaginationResponseDto(data, total, page, limit);
  }

  async findBySlug(slug: string): Promise<Trick> {
    const trick = Array.from(this.tricks.values()).find((t) => t.slug === slug);
    if (!trick) {
      throw new NotFoundException(`Trick with slug "${slug}" not found`);
    }
    return trick;
  }

  async create(createTrickDto: CreateTrickDto): Promise<Trick> {
    const trick: Trick = {
      id: randomUUID(),
      ...createTrickDto,
      aka: createTrickDto.aka || [],
      prerequisites: createTrickDto.prerequisites || [],
      tags: createTrickDto.tags || [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.tricks.set(trick.id, trick);
    return trick;
  }

  async update(slug: string, updateTrickDto: UpdateTrickDto): Promise<Trick> {
    const trick = await this.findBySlug(slug);

    const updated: Trick = {
      ...trick,
      ...updateTrickDto,
      updatedAt: new Date(),
    };

    this.tricks.set(trick.id, updated);
    return updated;
  }

  async delete(slug: string): Promise<void> {
    const trick = await this.findBySlug(slug);
    this.tricks.delete(trick.id);
  }

  // Media methods
  async findMediaByTrickSlug(slug: string): Promise<MediaAsset[]> {
    await this.findBySlug(slug);
    // TODO: Implement media retrieval from database
    return [];
  }

  // Provenance methods
  async findProvenanceByTrickSlug(slug: string): Promise<ProvenanceClaim[]> {
    await this.findBySlug(slug);
    // TODO: Implement provenance retrieval from database
    return [];
  }

  // Tutorial methods
  async findTutorialsByTrickSlug(slug: string): Promise<TutorialLink[]> {
    await this.findBySlug(slug);
    // TODO: Implement tutorial retrieval from database
    return [];
  }
}
