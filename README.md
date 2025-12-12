# Skate Tricks API

A modern NestJS REST API with future GraphQL support for managing skate tricks.

## 🚀 Features

- **NestJS 11** - Latest version with best practices
- **TypeScript** - Strongly typed
- **REST API** - Currently implemented
- **GraphQL Ready** - Structured for future GraphQL implementation
- **Swagger/OpenAPI** - Automatic API documentation
- **Configuration Management** - Environment-based config with validation
- **Global Validation** - Request validation using class-validator
- **Error Handling** - Global exception filter
- **Logging** - Request/response logging interceptor
- **CORS** - Configurable cross-origin resource sharing
- **Modular Architecture** - Organized folder structure

## 📁 Project Structure

```
skate-tricks-api/
├── src/
│   ├── common/                    # Shared utilities and configurations
│   │   ├── config/                # Configuration files
│   │   │   ├── configuration.ts   # Configuration factory
│   │   │   ├── env.validation.ts  # Environment validation
│   │   │   └── index.ts
│   │   ├── decorators/            # Custom decorators
│   │   ├── filters/               # Exception filters
│   │   │   ├── all-exceptions.filter.ts
│   │   │   └── index.ts
│   │   ├── guards/                # Route guards
│   │   ├── interceptors/          # Request/response interceptors
│   │   │   ├── logging.interceptor.ts
│   │   │   └── index.ts
│   │   └── pipes/                 # Custom pipes
│   ├── modules/                   # Feature modules
│   │   ├── rest/                  # REST API modules
│   │   │   ├── example-rest.controller.ts
│   │   │   ├── rest.module.ts
│   │   │   └── index.ts
│   │   └── graphql/               # GraphQL modules (future)
│   │       ├── graphql.module.ts
│   │       └── index.ts
│   ├── app.controller.ts          # Root controller
│   ├── app.module.ts              # Root module
│   ├── app.service.ts             # Root service
│   └── main.ts                    # Application entry point
├── test/                          # E2E tests
├── .env                           # Environment variables
├── .env.example                   # Example environment variables
├── nest-cli.json                  # Nest CLI configuration
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript configuration
└── README.md                      # This file
```

## 🛠️ Installation

```bash
# Install dependencies
npm install
```

## 🏃 Running the Application

```bash
# Development mode with hot reload
npm run start:dev

# Production mode
npm run build
npm run start:prod

# Debug mode
npm run start:debug
```

The API will be available at:
- **API Base URL**: http://localhost:3000/api
- **Swagger Documentation**: http://localhost:3000/docs
- **Health Check**: http://localhost:3000/api

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov

# Watch mode
npm run test:watch
```

## 🔧 Configuration

The application uses environment variables for configuration. Copy `.env.example` to `.env` and adjust values:

```bash
# Application
NODE_ENV=development
PORT=3000
API_PREFIX=api

# CORS
CORS_ORIGIN=http://localhost:3000

# API Documentation
SWAGGER_TITLE=Skate Tricks API
SWAGGER_DESCRIPTION=API for managing skate tricks
SWAGGER_VERSION=1.0
SWAGGER_PATH=docs
```

## 📚 Adding Features

### Adding a New REST Module

```bash
# Generate a new module
nest generate module modules/tricks

# Generate a controller
nest generate controller modules/tricks

# Generate a service
nest generate service modules/tricks
```

### Adding GraphQL Support (Future)

When ready to add GraphQL:

1. Install GraphQL dependencies:
```bash
npm install @nestjs/graphql @nestjs/apollo @apollo/server graphql
```

2. Configure GraphQL module in `src/modules/graphql/graphql.module.ts`

3. Create resolvers, types, and schemas

4. GraphQL Playground will be available at: http://localhost:3000/graphql

## 🏗️ Architecture Principles

### REST Module
- Controllers handle HTTP requests
- Services contain business logic
- DTOs (Data Transfer Objects) for validation
- Swagger decorators for documentation

### Future GraphQL Module
- Resolvers handle GraphQL queries/mutations
- Input types for validation
- Object types for responses
- Schema-first or code-first approach

### Common Patterns
- Dependency Injection
- Repository Pattern (when adding database)
- Service Layer Pattern
- DTO Pattern
- Global Validation
- Global Exception Handling

## 🔐 Best Practices Implemented

- ✅ Environment variable validation
- ✅ Global validation pipes
- ✅ Global exception filters
- ✅ Request/response logging
- ✅ Swagger API documentation
- ✅ CORS configuration
- ✅ TypeScript strict mode
- ✅ ESLint + Prettier
- ✅ Modular architecture
- ✅ Separation of concerns

## 📦 Adding Database (Next Steps)

To add database support:

```bash
# For PostgreSQL with TypeORM
npm install @nestjs/typeorm typeorm pg

# For MongoDB with Mongoose
npm install @nestjs/mongoose mongoose

# For Prisma
npm install @prisma/client
npm install -D prisma
```

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run tests
4. Submit a pull request

## 📄 License

UNLICENSED - Private project

## 🔗 Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [NestJS GraphQL](https://docs.nestjs.com/graphql/quick-start)
- [Swagger/OpenAPI](https://docs.nestjs.com/openapi/introduction)
- [TypeORM](https://typeorm.io)
- [Prisma](https://www.prisma.io)
