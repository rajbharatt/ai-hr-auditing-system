# Tech Stack Documentation (Generic Reference)

This document describes a full-stack monorepo tech stack in detail. Use it as a reference for new projects or to onboard developers. All sections are written generically so they can be applied to any project using this stack.

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [Monorepo & Package Management](#2-monorepo--package-management)
3. [Frontend Stack](#3-frontend-stack)
4. [Backend Stack](#4-backend-stack)
5. [Authentication](#5-authentication)
6. [Database & ORM](#6-database--orm)
7. [Code Quality & Tooling](#7-code-quality--tooling)
8. [Environment & Configuration](#8-environment--configuration)
9. [Quick Reference & Commands](#9-quick-reference--commands)
10. [Testing](#10-testing)
11. [Deployment Considerations](#11-deployment-considerations)

---

## 1. Architecture Overview

### High-Level Structure

- **Monorepo**: Single repository containing multiple applications and shared packages.
- **Frontend**: A Next.js application (e.g. under `apps/web`) serving the UI.
- **Backend**: A FastAPI application (e.g. under `apps/api`) serving REST APIs.
- **Shared packages**: Reusable configs for TypeScript, ESLint, and Prettier under `packages/*`.

### Communication

- Frontend talks to backend via HTTP (REST). CORS is configured on the API for the frontend origin.
- Backend can use environment variables for third-party services (email, external APIs, etc.).

### Build & Run Model

- **Development**: Run frontend and backend separately (e.g. `pnpm dev:web`, `pnpm dev:api` or equivalent).
- **Build**: Turborepo runs `build` (and optionally `lint`) across workspaces with dependency order.
- **Production**: Frontend is built as a static/SSR app; backend runs as an ASGI server (e.g. Uvicorn).

---

## 2. Monorepo & Package Management

### pnpm Workspaces

- **Package manager**: `pnpm` with workspaces.
- **Workspace definition**: Root `pnpm-workspace.yaml` lists `apps/*` and `packages/*`.
- **Lockfile**: Single `pnpm-lock.yaml` at the root. Use `pnpm install` at the root to install all dependencies.

**Why pnpm**

- Efficient disk usage via content-addressable store.
- Strict dependency resolution (no phantom dependencies).
- Native workspace support and `workspace:*` protocol for internal packages.

### Turborepo

- **Role**: Task runner for the monorepo (build, lint, dev).
- **Config**: `turbo.json` at the root defines tasks and their dependencies.

**Common task patterns**

- **build**: Depends on `^build` (build dependencies first). Outputs: e.g. `.next/**`, `dist/**`.
- **lint**: Depends on `^lint` so shared packages are linted before apps.
- **dev**: `cache: false`, `persistent: true` so the dev server is not cached and keeps running.

**Running commands**

- From root: `pnpm build`, `pnpm dev`, `pnpm lint` (runs Turbo).
- Single app: `pnpm --filter <app-name> <script>` (e.g. `pnpm --filter web dev`).

### Internal Packages

- **TypeScript config**: Shared base `tsconfig` (e.g. `packages/typescript-config`). Apps extend it and add app-specific options (e.g. Next.js plugin, path aliases).
- **ESLint config**: Shared ESLint config package; apps can extend it and add framework-specific configs (e.g. Next.js).
- **Prettier config**: Shared Prettier config (e.g. `index.json`) for consistent formatting across the repo.

Refer to these in app `package.json` with `"@scope/typescript-config": "workspace:*"` and similar.

---

## 3. Frontend Stack

### Next.js

- **Version**: 16.x (or current LTS).
- **Role**: React framework with App Router, server and client components, API routes (if used), and built-in optimizations.

**App Router**

- Routes live under `src/app/` (or `app/`).
- `layout.tsx`: Root layout (fonts, metadata, global providers).
- `page.tsx`: Page components. Use `"use client"` only where client interactivity is needed.
- `loading.tsx` / `error.tsx`: Loading and error boundaries.

**Configuration**

- `next.config.ts`: Extend `NextConfig`; add env rewrites, redirects, or image domains as needed.
- Path alias: e.g. `@/*` → `./src/*` in `tsconfig.json` for clean imports.

### React

- **Version**: 19.x.
- **Usage**: Functional components, hooks. Prefer `const` for components and handlers (e.g. `const handleClick = () => {}`).

**Conventions**

- Use early returns for conditional rendering and guard clauses.
- Prefer `className` with Tailwind; use `class:` (or similar) for conditional classes when it improves readability.
- Event handlers: prefix with `handle` (e.g. `handleClick`, `handleKeyDown`).
- Accessibility: use semantic HTML, `aria-label`, `tabIndex` where appropriate, and keyboard handlers when needed.

### TypeScript

- **Strict mode**: Enabled in the base config.
- **Base config**: `composite: false`, `declaration: true`, `esModuleInterop: true`, `strict: true`, `target: "esnext"`, `moduleResolution: "node"`, `skipLibCheck: true`, `noUnusedLocals` / `noUnusedParameters`.
- **Next.js app**: Extend base config; add `next` plugin, `jsx: "react-jsx"`, and path aliases.

### Tailwind CSS

- **Version**: 4.x.
- **Integration**: Via `@tailwindcss/postcss` in PostCSS.

**PostCSS**

- `postcss.config.mjs`: Single plugin `@tailwindcss/postcss` with empty options (or theme extensions as needed).

**Global styles**

- In App Router, use a global CSS file (e.g. `src/app/globals.css`).
- Tailwind v4: `@import "tailwindcss"` and optional `@theme inline { }` for CSS variables (e.g. colors, fonts).
- Prefer Tailwind utility classes for layout and styling; use custom CSS only for things Tailwind doesn’t cover (e.g. scrollbar styling).

**Conventions**

- Use utility classes for layout, spacing, typography, and colors.
- Keep custom CSS minimal and in `@layer utilities` or `@layer components` when needed.

### Fonts

- Use `next/font` (e.g. Google fonts) in the root layout. Expose font variables (e.g. `--font-sans`, `--font-mono`) and reference them in Tailwind theme or `className` for consistent typography.

### Optional Frontend Libraries

- **Maps**: e.g. Mapbox GL JS for map UIs; load tokens and config from environment.
- **UI components**: Can add Radix/shadcn or similar; document in this section when adopted.

---

## 4. Backend Stack

### FastAPI

- **Role**: ASGI web framework for REST APIs.
- **Entrypoint**: A single `main.py` (or equivalent) that creates the `FastAPI` app, mounts routers, and configures middleware.

**App setup**

- Create app: `app = FastAPI(title="...", description="...")`.
- CORS: Use `CORSMiddleware` with configurable origins (from env), `allow_credentials=True`, and allowed methods/headers as needed.
- Routers: Mount with `app.include_router(router, prefix="/api", tags=["..."])`.
- Middleware: e.g. request logging, timing; add with `@app.middleware("http")` or equivalent.

**Conventions**

- Route handlers are async where I/O-bound.
- Use dependency injection (`Depends`) for DB sessions, current user, and shared logic.
- Raise `HTTPException` with appropriate status codes and messages.

### Python Version & Runtime

- **Python**: 3.x (specify in docs or CI). Use a virtual environment (venv, uv, or similar).
- **ASGI server**: Uvicorn. Run with `uvicorn main:app --reload --port 8000` in development.

### Project Structure (API)

- `main.py`: App creation, middleware, router registration.
- `database.py`: Engine, session factory, `get_db` dependency.
- `models/`: SQLAlchemy models (or single `models.py`).
- `schemas/`: Pydantic request/response schemas (or per-domain).
- `routers/`: Route modules; each exposes an `APIRouter`.
- `auth/`: Auth routes, dependencies, utils (JWT, password hashing).
- `services/`: Business logic and external API clients.
- `logger.py`: Logging setup (e.g. Loguru).

### Pydantic

- **Usage**: Request/response validation, settings, and shared DTOs.
- **Schemas**: Define `BaseModel` classes with field types and validators (e.g. `EmailStr`, `Field(..., min_length=8)`).
- **Settings**: Use `pydantic-settings` with `BaseSettings` for env-based config (e.g. database URL, secrets). Load `.env` via `python-dotenv` at app startup.

### Logging

- **Library**: Loguru.
- **Setup**: Remove default handler; add console handler (colorized, readable format) and file handler (rotation, retention, compression).
- **Standard logging**: Use an `InterceptHandler` so `logging` calls are forwarded to Loguru. Attach it to uvicorn and other noisy loggers; set their level to WARNING to reduce clutter.

---

## 5. Authentication

### Strategy

- **API**: Stateless JWT-based auth. Optional OAuth2 (e.g. Google) via token exchange.
- **Flow**: Client sends credentials to login endpoint; API returns access (and optionally refresh) token. Client sends `Authorization: Bearer <token>` on protected routes.

### Backend Components

**Password hashing**

- **Library**: `passlib` with `bcrypt`.
- **Context**: `CryptContext(schemes=["bcrypt"], deprecated="auto")`. Use `hash` for registration and `verify` for login.

**JWT**

- **Library**: `python-jose[cryptography]`.
- **Algorithm**: HS256 (or RS256 if you need key pairs).
- **Config**: Secret key and expiry from environment (e.g. `JWT_SECRET_KEY`, `ACCESS_TOKEN_EXPIRE_MINUTES`). Never commit secrets.
- **Helpers**: Create token with `exp` and optional claims (e.g. `sub`, `email`, `role`); decode and validate in dependencies.

**FastAPI integration**

- **Scheme**: `OAuth2PasswordBearer(tokenUrl="auth/login")` for password flow.
- **Dependency**: e.g. `get_current_user` that: extracts Bearer token, decodes JWT, validates payload, loads user from DB, returns user or raises 401.
- **Protected routes**: Add `Depends(get_current_user)` to route dependencies.

**Optional**

- Refresh tokens (long-lived, stored or signed); Google sign-in (verify `id_token` and create or link user).

### Frontend

- Store tokens securely (e.g. httpOnly cookie or memory + refresh). Send token in `Authorization` header for API calls. Redirect to login on 401 if using SPA.

---

## 6. Database & ORM

### SQLAlchemy

- **Version**: 2.x style (or current stable).
- **Usage**: Declarative models, `Session`, dependency injection for request-scoped sessions.

**Engine & session**

- Build engine from `DATABASE_URL` (env). Support SQLite (dev) and PostgreSQL (production). For SQLite use `connect_args={"check_same_thread": False}`.
- `SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)`.
- `get_db`: Yield a session in a try/finally and close in finally.

**Models**

- Base: `declarative_base()` from a single module (e.g. `database.py`).
- Define tables with `Column`, types, `ForeignKey`, `relationship`. Use UUID primary keys if desired (e.g. `UUID(as_uuid=True)` with PostgreSQL dialect).
- For production, use migrations (e.g. Alembic); avoid `create_all` in production.

### Database choice

- **Development**: SQLite is fine (single file, no extra setup).
- **Production**: Prefer PostgreSQL; set `DATABASE_URL=postgresql://user:password@host/dbname`.

### Pydantic & ORM

- Use `model_config = ConfigDict(from_attributes=True)` (or `orm_mode = True` in Pydantic v1) on response schemas that are built from ORM models.

---

## 7. Code Quality & Tooling

### ESLint

- **Scope**: JavaScript/TypeScript in the monorepo.
- **Root**: Root `eslint.config.mjs` (flat config) mainly sets global ignores (`node_modules`, `.next`, `dist`, etc.).
- **App**: Next.js app uses `eslint-config-next` (core-web-vitals, TypeScript). Can extend shared `@scope/eslint-config` if present (e.g. TypeScript + Prettier integration).

**Conventions**

- Fix auto-fixable issues in CI or pre-commit. Use `eslint --fix` for staged files.

### Prettier

- **Scope**: Formatting for `.ts`, `.tsx`, `.js`, `.jsx`, `.json`, `.md`.
- **Config**: Shared package (e.g. `singleQuote`, `trailingComma: "all"`, `printWidth: 100`, `tabWidth: 2`, `semi: true`). Apps extend or use the shared config.
- **Run**: `prettier --write "**/*.{ts,tsx,md}"` (or broader) from root; integrate with lint-staged.

### Ruff (Python)

- **Role**: Linter and formatter for Python (replaces Flake8, Black, isort in one tool).
- **Config**: `pyproject.toml` under the API app. Enable rule sets (e.g. E, F, I); set format options (quote style, indent, line ending).
- **Commands**: `ruff check <path>`, `ruff format <path>`. Use `--fix` for auto-fix in CI or pre-commit.

### Husky & lint-staged

- **Husky**: Git hooks. Typical use: `prepare` script runs `husky` so hooks are installed on `pnpm install`.
- **Pre-commit**: Runs `lint-staged`.
- **lint-staged config** (e.g. `.lintstagedrc.json`):
  - `*.{ts,tsx,js,jsx}`: `eslint --fix`, `prettier --write`.
  - `*.py`: `ruff check --fix`, `ruff format`.
  - `*.{json,md}`: `prettier --write`.

This keeps committed code formatted and lint-clean without running on the whole repo every time.

### TypeScript

- No unused locals/parameters; strict mode. Run `tsc --noEmit` in CI if not already covered by the build.

---

## 8. Environment & Configuration

### Frontend (Next.js)

- **File**: `.env.local` (or `.env`) in the app directory. Prefix public vars with `NEXT_PUBLIC_` if they must be exposed to the browser.
- **Usage**: `process.env.NEXT_PUBLIC_*` in client code; server-side can use any env var. Never commit secrets; provide `.env.example` with placeholder keys.

### Backend (FastAPI)

- **File**: `.env` in the API app directory. Load with `python-dotenv` at the very start of `main.py` (or in a settings module).
- **Settings**: Prefer a Pydantic `BaseSettings` model (e.g. `DATABASE_URL`, `JWT_SECRET_KEY`, `CORS_ORIGINS`, third-party API keys). Validate on startup.
- **Example**: Maintain `.env.example` with all keys and dummy/empty values; document required vs optional.

### CORS

- Backend reads allowed origins from env (e.g. `CORS_ORIGINS=http://localhost:3000`). Split by comma and strip; use in `CORSMiddleware(allow_origins=[...])`.

### Secrets

- Never commit `.env` or real secrets. Use different secrets per environment. In production use a secrets manager or platform env vars.

---

## 9. Quick Reference & Commands

### Root (monorepo)

| Command        | Description                          |
|----------------|--------------------------------------|
| `pnpm install` | Install all workspace dependencies   |
| `pnpm build`   | Build all apps (Turborepo)           |
| `pnpm dev`     | Run dev tasks for all apps           |
| `pnpm lint`    | Lint all workspaces                  |
| `pnpm format`  | Format with Prettier                 |
| `pnpm check`   | Lint (JS/TS + Python)                |

### Frontend app

| Command              | Description              |
|----------------------|--------------------------|
| `pnpm --filter web dev`   | Start Next.js dev server |
| `pnpm --filter web build` | Production build         |
| `pnpm --filter web start` | Start production server  |
| `pnpm --filter web lint`  | Run ESLint               |

### Backend app

| Command        | Description                    |
|----------------|--------------------------------|
| `cd apps/api && python -m uvicorn main:app --reload --port 8000` | Dev API server |
| `ruff check apps/api/ && ruff format --check apps/api/`         | Lint & format check |
| `ruff format apps/api/`                                         | Format Python      |

### First-time setup (generic)

1. Clone repo; ensure Node.js and pnpm are installed; run `pnpm install` at root.
2. Ensure Python 3 and a venv; install backend deps (e.g. `pip install -r apps/api/requirements.txt` or use uv).
3. Copy `apps/web/.env.example` to `apps/web/.env.local` and `apps/api/.env.example` to `apps/api/.env`; fill in non-secret values and placeholders for secrets.
4. Start DB if needed (e.g. PostgreSQL); set `DATABASE_URL` for the API.
5. Run backend: `pnpm dev:api` (or equivalent); run frontend: `pnpm dev:web` (or equivalent).
6. Open frontend URL (e.g. `http://localhost:3000`) and API docs (e.g. `http://localhost:8000/docs`).

### Dependencies (generic)

**Frontend (example)**

- `next`, `react`, `react-dom`
- `tailwindcss`, `@tailwindcss/postcss`
- `typescript`, `@types/node`, `@types/react`, `@types/react-dom`
- `eslint`, `eslint-config-next`
- Workspace refs: TypeScript config, ESLint config, Prettier config

**Backend (example)**

- `fastapi`, `uvicorn`
- `sqlalchemy`, `pydantic`, `pydantic-settings`, `python-dotenv`
- `python-jose[cryptography]`, `passlib[bcrypt]`, `bcrypt`
- `loguru`, `httpx`
- `ruff` (dev)

**Root (dev)**

- `turbo`, `prettier`, `husky`, `lint-staged`, `typescript`

---

## 10. Testing

### Frontend

- **Unit / component**: Use React Testing Library with Jest or Vitest. Test components in isolation; mock API calls.
- **E2E**: Use Playwright or Cypress against a running dev or staging environment. Document how to run (e.g. `pnpm --filter web test:e2e`).
- **Type checking**: `tsc --noEmit` as part of CI to catch type errors.

### Backend

- **Unit**: pytest (or unittest) for services, utils, and auth helpers. Use fixtures for DB session and test client.
- **API**: Test FastAPI routes with `TestClient`; use a test DB (SQLite in memory or a dedicated test database). Isolate tests (no shared state).
- **Coverage**: Run with `pytest --cov`; set a minimum threshold in CI if desired.

### CI

- Run lint (ESLint, Ruff, Prettier check), type check, and tests on every PR. Use the same Node and Python versions as production.

---

## 11. Deployment Considerations

### Frontend (Next.js)

- **Build**: `next build` produces an optimized output. For static export use `output: 'export'` in config if applicable.
- **Run**: `next start` or serve via a Node server / platform (Vercel, Node on a VM, etc.). Set `NODE_ENV=production`.
- **Env**: Ensure all `NEXT_PUBLIC_*` and server-side env vars are set in the deployment environment.

### Backend (FastAPI)

- **Server**: Run Uvicorn (or Gunicorn with Uvicorn workers) behind a reverse proxy (e.g. Nginx). Bind to a socket or localhost; let the proxy handle TLS and public port.
- **Process manager**: Use systemd, supervisord, or a platform (e.g. Docker, Kubernetes, PaaS) to keep the process running and restart on failure.
- **Env**: Provide `DATABASE_URL`, `JWT_SECRET_KEY`, CORS origins, and any third-party API keys via environment or secrets manager.

### Database

- Use PostgreSQL in production. Run migrations (e.g. Alembic) as part of deploy or a separate step. Back up regularly.

### Security

- HTTPS only; secure cookies if using cookie-based auth. Rotate secrets and use strong `JWT_SECRET_KEY`. Keep dependencies updated.

---

## Applying This to a New Project

1. **Monorepo**: Create root `package.json`, `pnpm-workspace.yaml`, `turbo.json`; add `apps/web`, `apps/api`, and `packages/*` config packages.
2. **Frontend**: Scaffold Next.js app with App Router, TypeScript, Tailwind v4, and path alias; add shared configs.
3. **Backend**: Scaffold FastAPI app with `main.py`, `database.py`, routers, auth module, and Pydantic schemas; add `requirements.txt` and `pyproject.toml` for Ruff.
4. **Auth**: Implement JWT + password hashing and `get_current_user`; protect routes with `Depends(get_current_user)`.
5. **Quality**: Add ESLint (Next.js + shared), Prettier (shared), Ruff, Husky, and lint-staged with the patterns above.
6. **Env**: Add `.env.example` for both apps; document required variables in README or this doc.
7. **Docs**: Copy or adapt this TECH_STACK.md and trim or extend sections to match the new project.

Keep this document updated when you add new tools (e.g. testing, E2E, Docker) or change versions so it stays a reliable generic reference.
