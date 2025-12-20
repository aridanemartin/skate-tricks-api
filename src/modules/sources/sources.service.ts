import { randomUUID } from 'node:crypto';
import { Injectable, NotFoundException } from '@nestjs/common';
import type { Source } from '../../common/types/entities';
import type { CreateSourceDto, UpdateSourceDto } from './dto';

@Injectable()
export class SourcesService {
  // In-memory storage for now - replace with actual database later
  private sources: Map<string, Source> = new Map();

  async findAll(): Promise<Source[]> {
    return Array.from(this.sources.values());
  }

  async findById(id: string): Promise<Source> {
    const source = this.sources.get(id);
    if (!source) {
      throw new NotFoundException(`Source with id "${id}" not found`);
    }
    return source;
  }

  async create(createSourceDto: CreateSourceDto): Promise<Source> {
    const source: Source = {
      id: randomUUID(),
      ...createSourceDto,
      publishedAt: createSourceDto.publishedAt ? new Date(createSourceDto.publishedAt) : undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.sources.set(source.id, source);
    return source;
  }

  async update(id: string, updateSourceDto: UpdateSourceDto): Promise<Source> {
    const source = await this.findById(id);

    const updated: Source = {
      ...source,
      ...updateSourceDto,
      publishedAt: updateSourceDto.publishedAt
        ? new Date(updateSourceDto.publishedAt)
        : source.publishedAt,
      updatedAt: new Date(),
    };

    this.sources.set(source.id, updated);
    return updated;
  }

  async delete(id: string): Promise<void> {
    const source = await this.findById(id);
    this.sources.delete(source.id);
  }
}
