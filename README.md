![SaaSKit Starter](public/og.jpg)

# SaaSKit - Tanstack Start Starter

### The Open Source boilerplate for TanStack Start & Better-Auth.

[![CI](https://github.com/paceui/saaskit-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/paceui/saaskit-starter/actions/workflows/ci.yml)
[![TanStack Start](https://img.shields.io/badge/TanStack%20Start-blue?style=flat&logo=react)](https://tanstack.com/start/latest)
[![Better Auth](https://img.shields.io/badge/Better--Auth-green?style=flat)](https://better-auth.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)

Stop wasting 3-4 hours setting up the basics. **SaaSKit Starter** provides a production-ready foundation with Authentication and Admin Layouts pre-configured, so you can skip the setup and start building your SaaS.

## ✨ Features

- **TanStack Start Integrated:** Server-side rendering (SSR) and static generation ready.
- **Authentication Ready:** Complete **Better-Auth** setup with functional Sign In and Sign Up UIs.
- **Admin Layout:** A responsive, sidebar-navigation layout ready for your dashboard.
- **UI Components:** Styled with Tailwind CSS and **Lucide Icons**.
- **Modular Architecture:** Designed to be easily extended or stripped down.
- **Validation:** Zod schemas validate auth forms at the boundary.
- **Observability:** Structured JSON logging, optional Sentry error tracking, health checks and Prometheus metrics.
- **Quality Tooling:** TypeScript strict mode, ESLint, Prettier, Vitest and GitHub Actions CI.

## 🚀 Quick Setup

Follow these steps to get your project up and running locally.

### 1. Clone and Install

Clone the repository and install the dependencies.

```bash
git clone https://github.com/paceui/saaskit-starter.git
cd saaskit-starter
npm ci
```

### 2. Environment Configuration

**Important:** You need to configure your environment variables before migrating the database. Rename the example file and add your Database URL and Auth Secret.

```bash
cp .env.example .env
```

| Variable                         | Required | Description                                                               |
| -------------------------------- | -------- | ------------------------------------------------------------------------- |
| `BASE_URL`                       | Yes      | Public base URL of the application (for example `http://localhost:3000`). |
| `SESSION_SECRET`                 | Yes      | Secret used for session signing.                                          |
| `BETTER_AUTH_SECRET`             | Yes      | Secret used by Better Auth.                                               |
| `DATABASE_PATH`                  | No       | SQLite database path (defaults to `./sqlite.db`).                         |
| `APP_VERSION`                    | No       | Version reported by `/api/health` (defaults to the package version).      |
| `LOG_LEVEL`                      | No       | Server log level: `debug`, `info`, `warn` or `error`.                     |
| `VITE_LOG_LEVEL`                 | No       | Client log level: `debug`, `info`, `warn` or `error`.                     |
| `VITE_SENTRY_DSN`                | No       | Sentry DSN. When set, client-side error tracking is enabled.              |
| `VITE_SENTRY_TRACES_SAMPLE_RATE` | No       | Sentry traces sample rate between `0` and `1` (defaults to `0.1`).        |

### 3. Database Migration

Once your `.env` is set up, run the Better-Auth migration to prepare your database.

```bash
npx @better-auth/cli@latest migrate --config=src/features/auth/auth.ts
```

### 4. Run Development Server

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

## 🧰 Scripts

| Command                 | Description                                     |
| ----------------------- | ----------------------------------------------- |
| `npm run dev`           | Start the development server.                   |
| `npm run build`         | Build for production and run TypeScript checks. |
| `npm run preview`       | Preview the production build.                   |
| `npm run typecheck`     | Run the TypeScript compiler in check-only mode. |
| `npm run lint`          | Run ESLint.                                     |
| `npm run lint:fix`      | Fix ESLint issues automatically.                |
| `npm run format:write`  | Format files with Prettier.                     |
| `npm run format:check`  | Verify formatting with Prettier.                |
| `npm test`              | Run unit and component tests with Vitest.       |
| `npm run test:watch`    | Run Vitest in watch mode.                       |
| `npm run test:coverage` | Run tests with coverage reporting.              |

## 🐳 Docker & Dev Container

Build and run the production image:

```bash
docker build -t saaskit-starter .
docker run --rm -p 3000:3000 --env-file .env -v saaskit-data:/app/data saaskit-starter
```

The container stores the SQLite database at `/app/data/sqlite.db` and exposes a health check at `/api/health`. Run the Better Auth migration against the same volume before starting the container.

For a reproducible local environment in VS Code, open the repository using the Dev Containers extension. The configuration in `.devcontainer/devcontainer.json` installs dependencies with `npm ci` and forwards port 3000.

## 🩺 Observability

- **Logging:** `src/lib/logger.ts` emits structured JSON logs with scoped loggers and automatic redaction of sensitive fields such as passwords and tokens.
- **Error tracking:** `src/lib/error-tracking.ts` integrates with Sentry when `VITE_SENTRY_DSN` is configured and always writes structured error logs. Route errors are captured by the root error boundary.
- **Health check:** `GET /api/health` returns service status, version, uptime, database initialization state and metric counts (`200` when healthy, `503` when degraded).
- **Metrics:** `GET /api/metrics` exposes Prometheus text format metrics, including auth request counts and durations and form submission outcomes.

## 🏗️ Architecture

```text
src/
├── components/        # Auth, form, landing, layout and shared UI components
│   └── auth/          # Sign in, sign up and forgot password forms
├── features/auth/     # Better Auth configuration, client, server functions, schemas and types
├── lib/               # Logger, error tracking, metrics, health, links and utilities
├── routes/            # TanStack Router file-based routes
│   ├── _auth/         # Public auth pages
│   ├── _protected/    # Authenticated dashboard pages
│   └── api/           # Auth, health and metrics server routes
├── styles/            # Tailwind CSS and component styles
├── router.tsx         # Router creation and error tracking initialization
└── test/              # Vitest setup
```

## 🔬 Testing and Quality

- Unit tests cover auth validation schemas, structured logging, metrics, health checks and utilities.
- Component tests use React Testing Library to verify validation, error handling and successful submissions for the auth forms.
- CI runs linting, formatting checks, type checking, tests with coverage, production build and `npm audit --audit-level=high` on every push and pull request.
- Dependabot checks for npm, GitHub Actions and Docker base image updates weekly.

See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines and [CHANGELOG.md](CHANGELOG.md) for release history.

## 📚 Documentation

For the most up-to-date documentation, guides, and deployment examples, visit our online docs:

👉 **[saaskit.paceui.com](https://saaskit.paceui.com/docs)**
