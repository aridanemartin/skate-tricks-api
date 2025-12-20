# MongoDB Setup Guide for Local Development

This guide provides multiple options for running MongoDB locally for the skate-tricks-api project.

## Option 1: MongoDB with Docker (Recommended)

The easiest and most isolated way to run MongoDB locally.

### Using Docker Compose

1. **Create a `docker-compose.yml` file** in your project root:

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:7.0
    container_name: skate-tricks-mongo
    restart: unless-stopped
    ports:
      - '27017:27017'
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: password123
      MONGO_INITDB_DATABASE: skate_tricks
    volumes:
      - mongodb_data:/data/db
      - ./mongo-init:/docker-entrypoint-initdb.d
    networks:
      - skate-tricks-network

  mongo-express:
    image: mongo-express:latest
    container_name: skate-tricks-mongo-express
    restart: unless-stopped
    ports:
      - '8081:8081'
    environment:
      ME_CONFIG_MONGODB_ADMINUSERNAME: admin
      ME_CONFIG_MONGODB_ADMINPASSWORD: password123
      ME_CONFIG_MONGODB_URL: mongodb://admin:password123@mongodb:27017/
      ME_CONFIG_BASICAUTH: false
    depends_on:
      - mongodb
    networks:
      - skate-tricks-network

volumes:
  mongodb_data:
    driver: local

networks:
  skate-tricks-network:
    driver: bridge
```

2. **Start MongoDB**:
```bash
docker-compose up -d
```

3. **Stop MongoDB**:
```bash
docker-compose down
```

4. **View logs**:
```bash
docker-compose logs -f mongodb
```

5. **Access Mongo Express** (GUI): http://localhost:8081

### Using Docker CLI Only

```bash
# Run MongoDB
docker run -d \
  --name skate-tricks-mongo \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password123 \
  -v mongodb_data:/data/db \
  mongo:7.0

# Stop MongoDB
docker stop skate-tricks-mongo

# Start MongoDB again
docker start skate-tricks-mongo

# Remove container
docker rm skate-tricks-mongo
```

## Option 2: MongoDB Memory Server (In-Memory)

Perfect for testing and development without persistence.

### Installation

```bash
npm install --save-dev mongodb-memory-server
```

### Setup

1. **Create a MongoDB module** `src/common/database/mongodb.module.ts`:

```typescript
import { Module, Global, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { MongoClient } from 'mongodb';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { ConfigService } from '@nestjs/config';

@Global()
@Module({
  providers: [
    {
      provide: 'MONGO_CLIENT',
      useFactory: async (configService: ConfigService) => {
        const nodeEnv = configService.get('NODE_ENV');
        let uri: string;

        if (nodeEnv === 'test' || nodeEnv === 'development') {
          // Use in-memory MongoDB for dev/test
          const mongod = await MongoMemoryServer.create();
          uri = mongod.getUri();
          console.log('Using MongoDB Memory Server:', uri);
        } else {
          // Use real MongoDB for production
          uri = configService.get('MONGODB_URI');
        }

        const client = new MongoClient(uri);
        await client.connect();
        return client;
      },
      inject: [ConfigService],
    },
    {
      provide: 'MONGO_DB',
      useFactory: (client: MongoClient, configService: ConfigService) => {
        const dbName = configService.get('MONGODB_DATABASE', 'skate_tricks');
        return client.db(dbName);
      },
      inject: ['MONGO_CLIENT', ConfigService],
    },
  ],
  exports: ['MONGO_CLIENT', 'MONGO_DB'],
})
export class MongoDBModule {}
```

2. **Import in `app.module.ts`**:

```typescript
import { MongoDBModule } from './common/database/mongodb.module';

@Module({
  imports: [
    ConfigModule.forRoot({...}),
    MongoDBModule, // Add this
    TricksModule,
    SkatersModule,
    SourcesModule,
  ],
})
export class AppModule {}
```

3. **Use in services**:

```typescript
import { Injectable, Inject } from '@nestjs/common';
import { Db, Collection } from 'mongodb';

@Injectable()
export class TricksService {
  private tricksCollection: Collection<Trick>;

  constructor(@Inject('MONGO_DB') private db: Db) {
    this.tricksCollection = this.db.collection<Trick>('tricks');
  }

  async findAll(): Promise<Trick[]> {
    return this.tricksCollection.find().toArray();
  }

  async findBySlug(slug: string): Promise<Trick | null> {
    return this.tricksCollection.findOne({ slug });
  }

  async create(trick: Trick): Promise<Trick> {
    await this.tricksCollection.insertOne(trick);
    return trick;
  }

  async update(slug: string, updates: Partial<Trick>): Promise<Trick | null> {
    const result = await this.tricksCollection.findOneAndUpdate(
      { slug },
      { $set: { ...updates, updatedAt: new Date() } },
      { returnDocument: 'after' }
    );
    return result || null;
  }

  async delete(slug: string): Promise<boolean> {
    const result = await this.tricksCollection.deleteOne({ slug });
    return result.deletedCount > 0;
  }
}
```

## Option 3: Testcontainers (Real MongoDB in Docker for Tests)

Perfect for integration tests with a real MongoDB instance.

### Installation

```bash
npm install --save-dev testcontainers @testcontainers/mongodb
```

### Example Test Setup

```typescript
import { Test } from '@nestjs/testing';
import { MongoDBContainer } from '@testcontainers/mongodb';
import { MongoClient } from 'mongodb';

describe('TricksService (integration)', () => {
  let container: MongoDBContainer;
  let client: MongoClient;

  beforeAll(async () => {
    container = await new MongoDBContainer('mongo:7.0').start();
    const uri = container.getConnectionString();
    client = new MongoClient(uri);
    await client.connect();
  });

  afterAll(async () => {
    await client.close();
    await container.stop();
  });

  it('should create and retrieve a trick', async () => {
    const db = client.db('test');
    const collection = db.collection('tricks');
    
    const trick = { slug: 'kickflip', name: 'Kickflip' };
    await collection.insertOne(trick);
    
    const found = await collection.findOne({ slug: 'kickflip' });
    expect(found?.name).toBe('Kickflip');
  });
});
```

## Option 4: Local MongoDB Installation

Install MongoDB directly on your system.

### macOS (using Homebrew)

```bash
# Install
brew tap mongodb/brew
brew install mongodb-community@7.0

# Start MongoDB
brew services start mongodb-community@7.0

# Stop MongoDB
brew services stop mongodb-community@7.0
```

### Ubuntu/Debian

```bash
# Import public key
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | sudo gpg --dearmor -o /usr/share/keyrings/mongodb-server-7.0.gpg

# Add repository
echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Install
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

## Connection Strings

Based on your setup:

- **Docker/Local MongoDB**: `mongodb://admin:password123@localhost:27017/skate_tricks?authSource=admin`
- **Memory Server**: Generated dynamically (see code above)
- **Local no-auth**: `mongodb://localhost:27017/skate_tricks`

## Environment Variables

Add to your `.env` file:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://admin:password123@localhost:27017/skate_tricks?authSource=admin
MONGODB_DATABASE=skate_tricks

# Or for no authentication
# MONGODB_URI=mongodb://localhost:27017/skate_tricks
```

## Installing MongoDB Driver

Choose one of these approaches:

### Option A: Native MongoDB Driver (Recommended for flexibility)

```bash
npm install mongodb
npm install --save-dev @types/mongodb
```

### Option B: Mongoose (ODM with schemas)

```bash
npm install @nestjs/mongoose mongoose
npm install --save-dev @types/mongoose
```

Example Mongoose setup:

```typescript
// app.module.ts
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGODB_URI),
    // ... other modules
  ],
})
export class AppModule {}

// trick.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Trick extends Document {
  @Prop({ required: true, unique: true })
  slug: string;

  @Prop({ required: true })
  name: string;

  @Prop([String])
  aka: string[];

  @Prop([String])
  categories: string[];
}

export const TrickSchema = SchemaFactory.createForClass(Trick);

// tricks.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Trick, TrickSchema } from './schemas/trick.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Trick.name, schema: TrickSchema }]),
  ],
  // ... controllers, services
})
export class TricksModule {}
```

## Recommended Workflow

For this project, I recommend:

1. **Development**: Docker Compose (Option 1) - Easy to start/stop, persistent data
2. **Testing**: MongoDB Memory Server (Option 2) - Fast, isolated, no cleanup needed
3. **CI/CD**: Testcontainers (Option 3) - Real MongoDB in ephemeral containers

## Database GUI Tools

- **Mongo Express**: http://localhost:8081 (included in docker-compose)
- **MongoDB Compass**: https://www.mongodb.com/products/compass (Download separately)
- **Studio 3T**: https://studio3t.com/ (Free for non-commercial)
- **VS Code Extension**: MongoDB for VS Code

## Next Steps

1. Choose your MongoDB setup option
2. Install the MongoDB driver (`npm install mongodb`)
3. Update your environment variables
4. Replace `Map<string, Entity>` in services with MongoDB collections
5. Add indexes for frequently queried fields (slug, categories, etc.)

## Sample Migration from In-Memory to MongoDB

```typescript
// Before (in-memory)
private tricks: Map<string, Trick> = new Map();

async findBySlug(slug: string): Promise<Trick> {
  const trick = Array.from(this.tricks.values()).find((t) => t.slug === slug);
  if (!trick) throw new NotFoundException();
  return trick;
}

// After (MongoDB)
constructor(@Inject('MONGO_DB') private db: Db) {
  this.tricksCollection = this.db.collection<Trick>('tricks');
  this.createIndexes(); // Create indexes on startup
}

private async createIndexes() {
  await this.tricksCollection.createIndex({ slug: 1 }, { unique: true });
  await this.tricksCollection.createIndex({ categories: 1 });
  await this.tricksCollection.createIndex({ name: 'text', aka: 'text' });
}

async findBySlug(slug: string): Promise<Trick> {
  const trick = await this.tricksCollection.findOne({ slug });
  if (!trick) throw new NotFoundException(`Trick with slug "${slug}" not found`);
  return trick;
}
```
