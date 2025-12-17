# Backend

NestJS API with PostgreSQL integration.

## Scripts

```bash
npm run start:dev   # Development (watch mode)
npm run start:prod  # Production
npm run lint        # Run ESLint
npm run test        # Run tests
```

## Structure

```
src/
├── auth/       # Authentication (login, register, session validation)
├── users/      # User CRUD operations
├── session/    # In-memory session management
└── main.ts     # App entry point
```

## Environment

Connects to PostgreSQL on `localhost:5432` with credentials:
- Database: `app`
- User: `postgres`
- Password: `postgres`
