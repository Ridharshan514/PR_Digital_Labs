# Security Policy

## Scope

This repository contains a static website, local development tooling, static build scripts, and browser regression tests. It does not contain a production application backend, database, authentication system, privileged roles, or serverless functions.

The security-review scope includes:

- Public HTML, CSS, JavaScript, and images
- Contact-form handling and the Web3Forms browser integration
- Third-party CDN and font dependencies
- The Node.js development server and build script
- Repository configuration and publicly committed content

## Reporting a Vulnerability

Please report suspected vulnerabilities privately to **contact@example.com**. Do not open a public issue containing credentials, private contact details, customer information, exploit payloads against production systems, or other sensitive material.

Include:

- The affected page or file
- A clear description of the issue and its potential impact
- Minimal reproduction steps
- Any relevant browser or runtime information

Do not test against the live website in a way that could interrupt service, submit unsolicited bulk messages, access another person's data, or damage content.

## Credential and Data Handling

- Never commit private API keys, passwords, signing keys, database connection strings, session tokens, or production records.
- The Web3Forms access key used by a static browser form is visible to visitors and must not be treated as a privileged secret.
- Do not place confidential credentials in `index.html`, browser JavaScript, or other static assets.
- Deploy only the generated `dist/` directory. The development server serves from the project root and is not intended as a hardened public production server.

## Third-Party Dependencies

GSAP, ScrollTrigger, and Font Awesome are loaded from cdnjs, and typography is delivered through Google Fonts. A conditional portfolio-image fallback uses Thum.io. These external services are part of the browser-side trust and availability model even though there are no npm runtime dependencies.
