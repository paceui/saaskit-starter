# Security Policy

## Supported Versions

Security fixes are applied to the latest release on the `main` branch.

## Reporting a Vulnerability

Please do not report security vulnerabilities through public GitHub issues.

Instead, contact the maintainers privately through the contact details on [paceui.com](https://paceui.com) or by email at support@paceui.com. Include:

- A description of the vulnerability and its potential impact
- Steps to reproduce the issue
- Affected versions or commit hashes
- Any suggested mitigations or fixes

We will acknowledge receipt as soon as possible and keep you informed while the issue is investigated and resolved.

## Security Practices

- Never commit real secrets or credentials. Use `.env` locally and configure secrets through your deployment platform.
- `.env.example` contains only placeholder values.
- Dependencies are audited in CI with `npm audit --audit-level=high`.
- Dependabot monitors npm, GitHub Actions and Docker dependencies for updates.
- Auth forms validate input with Zod and no longer include hardcoded default credentials.
- Structured logs redact sensitive fields such as passwords, tokens, secrets, cookies and authorization headers.
