# GraphQL Migration Guide

This guide will help you add GraphQL support to your NestJS application alongside the existing REST API.

## Prerequisites

- Existing REST API is working
- Familiarity with GraphQL concepts
- Understanding of NestJS modules

## Step 1: Install GraphQL Dependencies

```bash
npm install @nestjs/graphql @nestjs/apollo @apollo/server graphql
```

## Step 2: Configure GraphQL Module

Update `src/modules/graphql/graphql.module.ts`:

```typescript
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      playground: true,
      introspection: true,
      path: 'graphql', // GraphQL endpoint will be at /graphql
    }),
  ],
})
export class GraphqlModule {}
```

## Step 3: Import GraphQL Module in App Module

Update `src/app.module.ts`:

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import configuration from './common/config/configuration';
import { validate } from './common/config/env.validation';
import { RestModule } from './modules/rest';
import { GraphqlModule } from './modules/graphql'; // Add this

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validate,
      envFilePath: '.env',
    }),
    RestModule,
    GraphqlModule, // Add this
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

## Step 4: Create Your First Resolver

Create `src/modules/graphql/example.resolver.ts`:

```typescript
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { ObjectType, Field, Int, InputType } from '@nestjs/graphql';

// Define GraphQL Object Type
@ObjectType()
export class Example {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;
}

// Define GraphQL Input Type
@InputType()
export class CreateExampleInput {
  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;
}

// Create Resolver
@Resolver(() => Example)
export class ExampleResolver {
  private examples: Example[] = [
    { id: 1, name: 'Example 1', description: 'First example' },
    { id: 2, name: 'Example 2', description: 'Second example' },
  ];

  @Query(() => [Example], { name: 'examples' })
  findAll() {
    return this.examples;
  }

  @Query(() => Example, { name: 'example' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.examples.find((e) => e.id === id);
  }

  @Mutation(() => Example)
  createExample(@Args('createExampleInput') input: CreateExampleInput) {
    const newExample: Example = {
      id: this.examples.length + 1,
      ...input,
    };
    this.examples.push(newExample);
    return newExample;
  }
}
```

## Step 5: Register Resolver in GraphQL Module

Update `src/modules/graphql/graphql.module.ts`:

```typescript
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { ExampleResolver } from './example.resolver';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      playground: true,
      introspection: true,
      path: 'graphql',
    }),
  ],
  providers: [ExampleResolver],
})
export class GraphqlModule {}
```

## Step 6: Test Your GraphQL API

### Start the Application

```bash
npm run start:dev
```

### Access GraphQL Playground

Open your browser and navigate to:
```
http://localhost:3000/graphql
```

### Example Queries

**Get All Examples:**
```graphql
query {
  examples {
    id
    name
    description
  }
}
```

**Get Single Example:**
```graphql
query {
  example(id: 1) {
    id
    name
    description
  }
}
```

**Create Example:**
```graphql
mutation {
  createExample(createExampleInput: {
    name: "New Example"
    description: "This is a new example"
  }) {
    id
    name
    description
  }
}
```

## Architecture: REST + GraphQL

Your application will now support both REST and GraphQL:

- **REST API**: `http://localhost:3000/api/*`
  - Traditional REST endpoints
  - Swagger docs at `/docs`
  
- **GraphQL API**: `http://localhost:3000/graphql`
  - GraphQL queries and mutations
  - GraphQL Playground for testing

## Sharing Business Logic

To avoid code duplication, create shared services:

```typescript
// src/modules/shared/example.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class ExampleService {
  // Shared business logic
  findAll() {
    // Implementation
  }

  findOne(id: number) {
    // Implementation
  }

  create(data: any) {
    // Implementation
  }
}
```

Then inject this service in both REST controllers and GraphQL resolvers:

```typescript
// REST Controller
@Controller('examples')
export class ExamplesController {
  constructor(private readonly exampleService: ExampleService) {}
}

// GraphQL Resolver
@Resolver(() => Example)
export class ExampleResolver {
  constructor(private readonly exampleService: ExampleService) {}
}
```

## Best Practices

1. **Use DTOs for Validation**: Both REST and GraphQL should use the same validation logic
2. **Separate Concerns**: Keep resolvers thin, business logic in services
3. **Error Handling**: Implement consistent error handling for both APIs
4. **Authentication**: Use guards that work with both REST and GraphQL
5. **Documentation**: Maintain Swagger for REST and GraphQL schema for GraphQL

## Additional Features

### DataLoader (N+1 Problem)

Install DataLoader:
```bash
npm install dataloader
```

### Subscriptions (Real-time)

GraphQL subscriptions for real-time updates:

```typescript
@Subscription(() => Example)
exampleAdded() {
  return pubSub.asyncIterator('exampleAdded');
}
```

### Authentication

Use guards that work with both:

```typescript
@UseGuards(GqlAuthGuard) // For GraphQL
@UseGuards(JwtAuthGuard) // For REST
```

## Resources

- [NestJS GraphQL Documentation](https://docs.nestjs.com/graphql/quick-start)
- [Apollo Server](https://www.apollographql.com/docs/apollo-server/)
- [GraphQL Best Practices](https://graphql.org/learn/best-practices/)
