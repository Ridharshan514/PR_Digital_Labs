# Contributing to Pro Realtors Digital Labs (Portfolio Repo)

This repository is maintained with a branch-and-Pull-Request workflow.

## Branching Convention

Always branch from `main`:

- `fix/<short-description>` — bug fixes
- `feat/<short-description>` — new features or enhancements
- `docs/<short-description>` — documentation updates
- `chore/<short-description>` — tooling, CI, or repository hygiene

Keep `main` deployable at all times. Do not force-push to `main`.

## Local Development & Verification

No `npm install` step is required (zero npm dependencies):

```bash
npm run dev    # Serves locally on http://localhost:8080
npm run build  # Builds static output into dist/
npm test       # Runs Node.js automated verification checks
```

For browser contact-form regression tests (requires Python 3 + Playwright Chromium):

```bash
python tests/contact_form_test.py
```

## Pull Request & Code Review Standards

Every Pull Request should:

1. Reference a genuine GitHub Issue (`Closes #<id>`).
2. Stay focused on a single logical change.
3. Pass `npm run build` and `npm test`.
4. Never introduce secrets, real API keys, or private business contact details.
5. Keep `index.html` and `sections/` synchronized when editing shared markup.
