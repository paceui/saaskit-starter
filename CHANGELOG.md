# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - 2026-12-27

### Added

- Structured JSON logger with scoped loggers and sensitive field redaction.
- Optional Sentry error tracking initialized through `VITE_SENTRY_DSN`.
- Root route error boundary and not-found page that capture unexpected errors.
- Health check endpoint at `/api/health` and Prometheus metrics endpoint at `/api/metrics`.
- Request and form submission instrumentation.
- Vitest test suite with React Testing Library covering schemas, forms, logger, metrics, health checks and utilities.
- ESLint flat configuration and Prettier format check script.
- GitHub Actions CI workflow running lint, format check, typecheck, tests with coverage, build and dependency audit.
- Dependabot configuration for npm, GitHub Actions and Docker updates.
- Tracked `package-lock.json` for reproducible installs.
- Dockerfile, `.dockerignore` and dev container configuration.
- `CHANGELOG.md` and `CONTRIBUTING.md`.

### Changed

- Upgraded Vite and `@vitejs/plugin-react` for TanStack Start compatibility.
- Replaced raw `console` calls with the structured logger.
- Extracted auth form Zod schemas into `src/features/auth/schemas.ts`.
- Formatted the codebase with Prettier.

### Fixed

- Removed hardcoded default credential values from the sign in and sign up forms.
- Removed leftover debug `console.info` call from the form input component.
- Fixed unused `type` prop handling in the password input component.

## [0.1.0] - 2025-12-18

### Added

- Initial SaaSKit starter with TanStack Start, Better Auth, Tailwind CSS and DaisyUI.
- Authentication pages (sign in, sign up, forgot password, sign out) and protected admin layout.
- Landing page, theme toggle and base UI components.
