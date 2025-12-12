# Project Structure Overview

## Directory Layout

```
skate-tricks-api/
│
├── dist/                          # Compiled output (generated)
│
├── node_modules/                  # Dependencies (generated)
│
├── src/                           # Source code
│   │
│   ├── common/                    # Shared utilities and configurations
│   │   ├── config/
│   │   │   ├── configuration.ts   # Environment configuration factory
│   │   │   ├── env.validation.ts  # Environment variables validation with class-validator
│   │   │   └── index.ts
│   │   │
│   │   ├── decorators/            # Custom parameter decorators
│   │   │                          # Example: @CurrentUser(), @Roles()
│   │   │
│   │   ├── filters/               # Exception filters
│   │   │   ├── all-exceptions.filter.ts  # Global error handler
│   │   │   └── index.ts
│   │   │
│   │   ├── guards/                # Route guards for authentication/authorization
│   │   │                          # Example: JwtAuthGuard, RolesGuard
│   │   │
│   │   ├── interceptors/          # Request/response interceptors
│   │   │   ├── logging.interceptor.ts    # HTTP request logging
│   │   │   └── index.ts
│   │   │
│   │   └── pipes/                 # Custom validation pipes
│   │                              # Example: ParseIntPipe, ValidationPipe extensions
│   │
│   ├── modules/                   # Feature modules
│   │   │
│   │   ├── rest/                  # REST API modules
│   │   │   ├── example-rest.controller.ts  # Example REST controller
│   │   │   ├── rest.module.ts              # REST module aggregator
│   │   │   └── index.ts
│   │   │
│   │   └── graphql/               # GraphQL modules (placeholder for future)
│   │       ├── graphql.module.ts  # GraphQL configuration module
│   │       └── index.ts
│   │
│   ├── app.controller.spec.ts     # Root controller tests
│   ├── app.controller.ts          # Root controller (health check)
│   ├── app.module.ts              # Root module (application entry)
│   ├── app.service.ts             # Root service
│   └── main.ts                    # Bootstrap file
│
├── test/                          # End-to-end tests
│   ├── app.e2e-spec.ts
│   └── jest-e2e.json
│
├── .env                           # Environment variables (not in git)
├── .env.example                   # Example environment variables (in git)
├── .gitignore                     # Git ignore rules
├── .prettierrc                    # Prettier configuration
├── eslint.config.mjs              # ESLint configuration
├── nest-cli.json                  # Nest CLI configuration
├── package.json                   # Dependencies and scripts
├── tsconfig.build.json            # TypeScript build configuration
├── tsconfig.json                  # TypeScript configuration
├── GRAPHQL_MIGRATION.md           # GraphQL migration guide
└── README.md                      # Project documentation
```

## Module Organization

### Common Module (`src/common/`)
Houses shared functionality used across the application:
- **config/**: Environment configuration and validation
- **decorators/**: Custom parameter decorators for controllers/resolvers
- **filters/**: Exception filters for error handling
- **guards/**: Authentication and authorization guards
- **interceptors/**: Request/response interceptors (logging, transformation)
- **pipes/**: Custom validation and transformation pipes

### Feature Modules (`src/modules/`)

#### REST Module (`src/modules/rest/`)
- Contains REST API endpoints
- Controllers handle HTTP requests
- Services contain business logic
- DTOs for request/response validation
- Swagger decorators for API documentation

#### GraphQL Module (`src/modules/graphql/`)
- Placeholder for future GraphQL implementation
- Will contain resolvers, types, and schemas
- Designed to coexist with REST API

## Adding New Features

### Adding a REST Feature

1. Generate module:
   ```bash
   nest g module modules/tricks
   ```

2. Generate controller:
   ```bash
   nest g controller modules/tricks
   ```

3. Generate service:
   ```bash
   nest g service modules/tricks
   ```

4. Create DTOs:
   ```
   src/modules/tricks/dto/
   ├── create-trick.dto.ts
   └── update-trick.dto.ts
   ```

5. Add to RestModule:
   ```typescript
   import { TricksModule } from '../tricks/tricks.module';
   
   @Module({
     imports: [TricksModule],
   })
   export class RestModule {}
   ```

### Adding Shared Services

Create shared services that can be used by both REST and GraphQL:

```
src/modules/shared/
├── shared.module.ts
└── services/
    ├── tricks.service.ts
    └── users.service.ts
```

## File Naming Conventions

- **Controllers**: `*.controller.ts` - Handle HTTP requests
- **Services**: `*.service.ts` - Business logic
- **Modules**: `*.module.ts` - Feature modules
- **DTOs**: `*.dto.ts` - Data Transfer Objects
- **Entities**: `*.entity.ts` - Database entities (when added)
- **Interfaces**: `*.interface.ts` - TypeScript interfaces
- **Guards**: `*.guard.ts` - Route guards
- **Interceptors**: `*.interceptor.ts` - Request/response interceptors
- **Filters**: `*.filter.ts` - Exception filters
- **Pipes**: `*.pipe.ts` - Custom pipes
- **Decorators**: `*.decorator.ts` - Custom decorators
- **Tests**: `*.spec.ts` - Unit tests
- **E2E Tests**: `*.e2e-spec.ts` - End-to-end tests

## Configuration Files

- **nest-cli.json**: Nest CLI settings (compiler, assets, etc.)
- **tsconfig.json**: TypeScript compiler options
- **tsconfig.build.json**: Production build TypeScript options
- **eslint.config.mjs**: ESLint rules and plugins
- **.prettierrc**: Code formatting rules
- **package.json**: Dependencies, scripts, and metadata

## Best Practices

1. **Separation of Concerns**: Keep controllers thin, move logic to services
2. **Module Encapsulation**: Each module should be self-contained
3. **Dependency Injection**: Use NestJS DI for loose coupling
4. **Configuration**: Use ConfigService for environment variables
5. **Validation**: Use class-validator for DTOs
6. **Error Handling**: Use custom exception filters
7. **Logging**: Use NestJS Logger or custom interceptors
8. **Testing**: Write unit tests for services, e2e tests for controllers

## Next Steps

1. **Add Database**: Integrate TypeORM, Prisma, or Mongoose
2. **Add Authentication**: JWT, OAuth, or Passport strategies
3. **Add GraphQL**: Follow GRAPHQL_MIGRATION.md guide
4. **Add Caching**: Redis or in-memory caching
5. **Add Queue**: Bull or BullMQ for background jobs
6. **Add Monitoring**: Prometheus, Grafana, or similar
