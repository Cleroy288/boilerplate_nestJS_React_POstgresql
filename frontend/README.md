# Frontend

React 19 + TypeScript + Vite application.

## Scripts

```bash
npm run dev     # Development server (port 5173)
npm run build   # Production build
npm run lint    # Run ESLint
npm run preview # Preview production build
```

## Structure

```
src/
├── api/        # API client functions
├── hooks/      # Custom React hooks (useAuth)
├── models/     # TypeScript models (User)
├── pages/      # Page components
└── App.tsx     # Root component
```

## Features

- Login / Register pages
- Session validation on app load
- Protected dashboard
- Auto-redirect based on auth status
