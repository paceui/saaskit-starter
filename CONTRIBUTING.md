# Contributing to SaaSKit Starter

Thanks for your interest in improving SaaSKit Starter! This guide covers local setup, project conventions and the pull request process.

## Development Setup

### Option 1: Local

1. Install [Node.js](https://nodejs.org/) 22.12 or newer (Node 24 is used in CI).
2. Clone the repository and install dependencies:

    ```bash
    git clone https://github.com/paceui/saaskit-starter.git
    cd saaskit-starter
    npm ci
    ```

3. Create your local environment file and fill in the required values:

    ```bash
    cp .env.example .env
    ```

4. Run the Better Auth database migration:

    ```bash
    npx @better-auth/cli@latest migrate --config=src/features/auth/auth.ts
    ```

5. Start the development server:

    ```bash
    npm run dev
    ```

### Option 2: Dev Container

Open the repository in VS Code with the Dev Containers extension. The configuration in `.devcontainer/devcontainer.json` installs dependencies automatically and forwards port 3000.

### Option 3: Docker

```bash
docker build -t saaskit-starter .
docker run --rm -p 3000:3000 --env-file .env -v saaskit-data:/app/data saaskit-starter
```

Run the Better Auth migration before starting the container so the SQLite database exists in the mounted volume.

## Available Scripts

| Command                 | Description                                     |
| ----------------------- | ----------------------------------------------- |
| `npm run dev`           | Start the Vite development server.              |
| `npm run build`         | Build for production and run TypeScript checks. |
| `npm run preview`       | Preview the production build.                   |
| `npm run typecheck`     | Run `tsc --noEmit`.                             |
| `npm run lint`          | Run ESLint across the repository.               |
| `npm run lint:fix`      | Automatically fix ESLint issues where possible. |
| `npm run format:write`  | Format files with Prettier.                     |
| `npm run format:check`  | Check formatting without writing changes.       |
| `npm test`              | Run the Vitest test suite once.                 |
| `npm run test:watch`    | Run tests in watch mode.                        |
| `npm run test:coverage` | Run tests and generate a coverage report.       |

## Coding Conventions

- Use TypeScript with strict mode enabled.
- Validate user input at boundaries with Zod schemas in `src/features/auth/schemas.ts`.
- Keep components small and colocated by feature.
- Use the structured logger from `src/lib/logger.ts` instead of `console` calls.
- Record errors through `src/lib/error-tracking.ts`.
- Format code with Prettier and resolve all ESLint errors before pushing.
- Add or update tests for behavior changes.

## Commit Messages

Use [Conventional Commits](https://www.conventionalcommits.org/) with a short lowercase summary:

- `feat(scope): ...` for new features
- `fix(scope): ...` for bug fixes
- `docs(scope): ...` for documentation changes
- `refactor(scope): ...` for code restructuring
- `test(scope): ...` for tests
- `chore(scope): ...` for tooling and maintenance
- `ci: ...` for CI/CD changes
- `style: ...` for formatting-only changes

Keep each commit focused on one logical change.

## Pull Request Process

1. Create a branch from `main`.
2. Make your changes with tests and documentation updates.
3. Run the full local verification suite:

    ```bash
    npm run lint
    npm run format:check
    npm run typecheck
    npm test
    npm run build
    npm audit --audit-level=high
    ```

4. Open a pull request describing the motivation, approach and any migration notes.
5. Ensure the CI workflow passes before requesting review.

## Reporting Bugs and Security Issues

- For bugs, open an issue with reproduction steps, expected behavior and actual behavior.
- Do not report security vulnerabilities in public issues. Contact the maintainers privately through the contact details in `license.md`.

## License

By contributing, you agree that your contributions are licensed under the project license in `license.md`.
