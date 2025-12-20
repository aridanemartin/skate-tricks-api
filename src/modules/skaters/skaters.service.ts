import { randomUUID } from 'node:crypto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { PaginationResponseDto } from '../../common/dto/pagination.dto';
import type { Skater } from '../../common/types/entities';
import type { CreateSkaterDto, SkaterQueryDto, UpdateSkaterDto } from './dto';

@Injectable()
export class SkatersService {
  // In-memory storage for now - replace with actual database later
  private skaters: Map<string, Skater> = new Map();

  async findAll(query: SkaterQueryDto): Promise<PaginationResponseDto<Skater>> {
    const { search, page = 1, limit = 20 } = query;

    let filtered = Array.from(this.skaters.values());

    // Apply search filter
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(
        (skater) =>
          skater.name.toLowerCase().includes(searchLower) ||
          skater.slug.toLowerCase().includes(searchLower) ||
          skater.nationality?.toLowerCase().includes(searchLower) ||
          skater.bio?.toLowerCase().includes(searchLower),
      );
    }

    // Pagination
    const total = filtered.length;
    const start = (page - 1) * limit;
    const end = start + limit;
    const data = filtered.slice(start, end);

    return new PaginationResponseDto(data, total, page, limit);
  }

  async findBySlug(slug: string): Promise<Skater> {
    const skater = Array.from(this.skaters.values()).find((s) => s.slug === slug);
    if (!skater) {
      throw new NotFoundException(`Skater with slug "${slug}" not found`);
    }
    return skater;
  }

  async create(createSkaterDto: CreateSkaterDto): Promise<Skater> {
    const skater: Skater = {
      id: randomUUID(),
      ...createSkaterDto,
      links: (createSkaterDto.links || []) as Skater['links'],
      birthDate: createSkaterDto.birthDate ? new Date(createSkaterDto.birthDate) : undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.skaters.set(skater.id, skater);
    return skater;
  }

  async update(slug: string, updateSkaterDto: UpdateSkaterDto): Promise<Skater> {
    const skater = await this.findBySlug(slug);

    const updated: Skater = {
      ...skater,
      ...updateSkaterDto,
      links: (updateSkaterDto.links || skater.links) as Skater['links'],
      birthDate: updateSkaterDto.birthDate ? new Date(updateSkaterDto.birthDate) : skater.birthDate,
      updatedAt: new Date(),
    };

    this.skaters.set(skater.id, updated);
    return updated;
  }

  async delete(slug: string): Promise<void> {
    const skater = await this.findBySlug(slug);
    this.skaters.delete(skater.id);
  }
}
