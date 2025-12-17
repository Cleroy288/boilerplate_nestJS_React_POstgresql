# Boilerplate

Full-stack authentication boilerplate with **NestJS**, **React 19**, and **PostgreSQL**.

## Features

- User registration with email/password
- Login with session-based authentication
- Session cookies (in-memory storage)
- Password confirmation validation

## Quick Start

```bash
# 1. Start PostgreSQL
docker compose up -d

# 2. Start backend (port 3000)
cd backend && npm install && npm run start:dev

# 3. Start frontend (port 5173)
cd frontend && npm install && npm run dev
```

Open http://localhost:5173

## Project Structure

```
├── backend/     # NestJS API
├── frontend/    # React + Vite
├── database/    # PostgreSQL init scripts
└── docker-compose.yml
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/register | Create account |
| POST | /auth/login | Login |
| GET | /auth/validate | Validate session |
| POST | /auth/logout | Logout |
