import type {
  Confidence,
  DatePrecision,
  Difficulty,
  MediaFormat,
  MediaKind,
  ProvenanceType,
  SourceType,
  Stance,
  TrickCategory,
  TutorialLevel,
  TutorialPlatform,
} from './enums';

export interface Trick {
  id: string;
  slug: string;
  name: string;
  aka: string[];
  stance?: Stance;
  categories: TrickCategory[];
  difficulty?: Difficulty;
  shortDescription: string;
  longDescription: string;
  prerequisites?: string[]; // Array of trick IDs
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Skater {
  id: string;
  slug: string;
  name: string;
  nationality?: string;
  birthDate?: Date;
  bio?: string;
  links: SkaterLink[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SkaterLink {
  type: 'website' | 'instagram' | 'wikipedia' | 'youtube' | 'other';
  url: string;
  label?: string;
}

export interface ProvenanceClaim {
  id: string;
  trickId: string;
  type: ProvenanceType;
  date?: Date;
  datePrecision: DatePrecision;
  skaterId?: string;
  description: string;
  confidence: Confidence;
  sourceId: string;
  createdAt: Date;
}

export interface Source {
  id: string;
  type: SourceType;
  title: string;
  publisher?: string;
  publishedAt?: Date;
  url?: string;
  notes?: string;
  license?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface MediaAsset {
  id: string;
  ownerType: 'trick' | 'skater' | 'source';
  ownerId: string;
  kind: MediaKind;
  alt: string;
  caption?: string;
  credit?: string;
  license?: string;
  createdAt: Date;
}

export interface MediaVariant {
  id: string;
  mediaAssetId: string;
  format: MediaFormat;
  url: string;
  width?: number;
  height?: number;
  durationMs?: number;
  sizeBytes?: number;
  hash?: string;
  isDefault: boolean;
}

export interface TutorialLink {
  id: string;
  trickId: string;
  platform: TutorialPlatform;
  title: string;
  url: string;
  language?: string;
  level: TutorialLevel;
  createdBySkaterId?: string;
  sourceId?: string;
  createdAt: Date;
}
