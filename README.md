# Full-Stack Technical Assignment

Modern full-stack application with NestJS GraphQL API and Next.js frontend in a Turborepo monorepo.

## 🏗️ Architecture

- **Monorepo**: Turborepo with pnpm
- **Backend**: NestJS + GraphQL + Prisma + PostgreSQL
- **Frontend**: Next.js 14 + Apollo Client + TypeScript
- **Design Pattern**: Clean Architecture (Hexagonal)

## 📁 Project Structure

\`\`\`
├── apps/
│   ├── api/          # NestJS GraphQL API
│   └── web/          # Next.js Frontend
├── packages/
│   └── shared/       # Shared types (optional)
├── turbo.json
└── package.json
\`\`\`

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- pnpm >= 8
- Docker (for PostgreSQL)

### Installation

1. **Install dependencies**
   \`\`\`bash
   pnpm install
   \`\`\`

2. **Start PostgreSQL**
   \`\`\`bash
   docker-compose up -d
   \`\`\`

3. **Setup environment variables**
   \`\`\`bash
   cp apps/api/.env.example apps/api/.env
   # Edit apps/api/.env with your values
   \`\`\`

4. **Generate Prisma Client**
   \`\`\`bash
   cd apps/api
   pnpm prisma:generate
   \`\`\`

5. **Run database migrations**
   \`\`\`bash
   pnpm prisma:migrate
   \`\`\`

6. **Seed the database**
   \`\`\`bash
   pnpm prisma:seed
   \`\`\`

7. **Start development servers**
   \`\`\`bash
   # From root directory
   pnpm dev
   \`\`\`

   - API: http://localhost:3001/graphql
   - Web: http://localhost:3000

## 🔐 Test Users

After seeding, you can login with:

| Username | Password  | Permissions |
|----------|-----------|-------------|
| admin    | admin123  | All         |
| user     | user123   | READ_USER   |
| guest    | guest123  | None        |

## 📊 GraphQL Playground

Visit http://localhost:3001/graphql to test the API.

### Example Queries

**Login**
\`\`\`graphql
mutation {
  login(input: { username: "admin", password: "admin123" }) {
    success
    message
  }
}
\`\`\`

**Get Current User**
\`\`\`graphql
query {
  whoAmI {
    id
    username
    permissions
  }
}
\`\`\`

**Get All Permissions**
\`\`\`graphql
query {
  permissions {
    name
    description
  }
}
\`\`\`

**Check Permission**
\`\`\`graphql
query {
  createUser
  readUser
  updateUser
  deleteUser
}
\`\`\`

**Logout**
\`\`\`graphql
mutation {
  logout
}
\`\`\`

## 🏛️ Clean Architecture Layers

### Domain Layer
- Business entities and core logic
- Framework-agnostic
- No external dependencies

### Application Layer
- Use cases (business rules)
- DTOs and interfaces
- Orchestrates domain logic

### Infrastructure Layer
- Database (Prisma)
- Security (JWT, bcrypt)
- External services

### Presentation Layer
- GraphQL resolvers
- Request/response handling
- Input validation

## 🧪 Testing

\`\`\`bash
# Run tests
pnpm test

# Run tests with coverage
pnpm test:cov

# Run e2e tests
pnpm test:e2e
\`\`\`

## 📦 Available Commands

| Command | Description |
|---------|-------------|
| \`pnpm dev\` | Start development servers |
| \`pnpm build\` | Build all apps |
| \`pnpm lint\` | Lint all code |
| \`pnpm test\` | Run all tests |
| \`pnpm db:migrate\` | Run database migrations |
| \`pnpm db:seed\` | Seed the database |
| \`pnpm db:studio\` | Open Prisma Studio |

## 🔒 Security Features

- ✅ HTTP-only cookies (XSS protection)
- ✅ bcrypt password hashing (10 rounds)
- ✅ JWT with short expiration (24h)
- ✅ CORS configuration
- ✅ Input validation
- ✅ Permission-based authorization

## 📝 Design Patterns Used

- Repository Pattern
- Dependency Injection
- Strategy Pattern (Passport.js)
- Guard Pattern (Authorization)
- DTO Pattern
- Facade Pattern (Resolvers)

## 🛠️ Tech Stack

### Backend
- NestJS
- GraphQL (Apollo Server)
- Prisma ORM
- PostgreSQL
- Passport.js + JWT
- bcrypt

### Frontend (Next Steps)
- Next.js 14
- Apollo Client
- TypeScript
- Tailwind CSS
- shadcn/ui

## 📄 License

MIT