# Pro Realtors Digital Labs

Public portfolio repository for the **Pro Realtors Digital Labs (PRD Labs)** agency website—a dark, terminal-inspired static web application showcasing digital services, client case studies, pricing, testimonials, and a project-inquiry workflow.

Live website: **[prorealtors.web.lk](https://prorealtors.web.lk)**

## Purpose

The site gives prospective real estate and business clients a fast, single-page overview of the agency's services, process, completed work, engagement tiers, and inquiry form. It is architected as a zero-dependency static site so it can be deployed cleanly on static hosting without requiring an application server or database.

## Key Features

- Responsive single-page agency website ([index.html](index.html)) with dedicated [privacy.html](privacy.html), [terms.html](terms.html), and [404.html](404.html) pages.
- Interactive Canvas 2D hero starfield and parallax visual effects (`js/threejs-hero.js`).
- GSAP 3.12.2 and ScrollTrigger scroll-driven reveals, counters, and horizontal process progression (`js/animations.js`).
- Mobile-first breakpoints and a swipeable process track.
- Filterable portfolio of four client projects with local imagery, project specs, and live links (`js/3d-portfolio.js`).
- Custom non-touch desktop cursor and magnetic button interactions (`js/cursor.js`).
- Contact form with client-side validation, 20-second request timeout handling, accessible error banners, and brief preservation on failure (`index.html`).
- Browser-side cookie consent preference stored in `localStorage`.
- SEO and crawler metadata: Open Graph tags, JSON-LD structured data, `robots.txt`, `sitemap.xml`, and `llms.txt`.
- Automated Python + Playwright browser regression suite for contact-form failure and success paths (`tests/contact_form_test.py`).

> **Note:** The newsletter input provides a local UI confirmation state only and is not connected to an external mailing-list provider.

## Technology Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| Markup | HTML5 | Semantic structure, forms, SEO metadata, JSON-LD |
| Styling | CSS3 | Custom design tokens, responsive layouts, animations |
| Scripting | Vanilla JavaScript (ES6+) | Portfolio filtering, modals, cursor, cookie consent, contact submission |
| Animations | GSAP 3.12.2 + ScrollTrigger (cdnjs) | Preloader exit, scroll progress, section reveals, process track |
| Graphics | HTML5 Canvas 2D API | Hero starfield, gradients, shooting stars (`js/threejs-hero.js` uses Canvas 2D, not Three.js) |
| Icons & Fonts | Font Awesome 6.4.0 (cdnjs), Google Fonts | UI/social icons and Bebas Neue, DM Sans, JetBrains Mono, Syne |
| Tooling | Node.js ES Modules | Local static dev server (`scripts/dev-server.mjs`) and static build copier (`scripts/build.mjs`) |
| Testing | Python 3, `unittest`, Playwright | End-to-end browser regression tests for contact-form behavior |

`package.json` intentionally has **zero npm runtime or dev dependencies**.

## System Architecture

```mermaid
flowchart TD
    Visitor[Visitor Browser] --> Static[Static HTML, CSS, and Vanilla JS]
    Static --> Assets[Local Images and Favicon]
    Static --> Canvas[Canvas 2D Hero Renderer]
    Static --> CDN[GSAP, ScrollTrigger & Font Awesome via cdnjs]
    Static --> Fonts[Google Fonts]
    Static --> Storage[localStorage: cookieConsent]
    Static --> Contact[Project Inquiry Form]
    Contact -->|JSON POST over HTTPS when configured| Web3Forms[Web3Forms API]
    Static -. conditional image fallback .-> Thumio[Thum.io Screenshot Fallback]

    Dev[Developer] --> NodeScripts[Node.js Dev Server & Build Scripts]
    NodeScripts --> Dist[dist/ Static Build Output]
    Dist --> Hosting[Static Hosting]
```

### Frontend Architecture

- **`index.html`** is the self-contained served homepage containing markup, section styles, navigation, cookie preferences, and the single authoritative Web3Forms contact-submission handler.
- **`sections/`** stores standalone markup copies for individual homepage sections (kept for reference/maintenance; not dynamically fetched at runtime).
- **`css/global.css`** defines shared color tokens, typography scale, cards, buttons, and responsive breakpoints.
- **`js/threejs-hero.js`** renders the visibility-aware Canvas 2D hero background.
- **`js/animations.js`** manages the preloader transition, scroll progress bar, counters, and ScrollTrigger sequences.
- **`js/3d-portfolio.js`** holds the client-side portfolio dataset, 3D hover tilt, category filtering, and case-study modal population.
- **`js/cursor.js`** implements pointer tracking and magnetic button physics on non-touch devices.

### Backend, Database, and Authentication

This project contains **no backend application server, database, ORM, migrations, authentication, or role-based access control**. All content is static, and contact submissions are sent directly from the browser to Web3Forms when an access key is configured.

## Project Directory Structure

```text
.
├── index.html                 # Main single-page application and inline contact handler
├── privacy.html               # Privacy policy page
├── terms.html                 # Terms of service page
├── 404.html                   # Custom not-found page
├── css/
│   └── global.css             # Global design system and responsive styles
├── js/
│   ├── animations.js          # GSAP & ScrollTrigger animations
│   ├── cursor.js              # Custom desktop cursor and magnetic interactions
│   ├── threejs-hero.js        # Canvas 2D hero background artwork
│   └── 3d-portfolio.js        # Portfolio data, filtering, and modal behavior
├── sections/                  # Standalone HTML section copies
├── images/                    # Logo and portfolio screenshots
├── scripts/
│   ├── dev-server.mjs         # Localhost-only Node.js static dev server
│   └── build.mjs              # Copies allowlisted static assets into dist/
├── tests/
│   └── contact_form_test.py   # Playwright browser regression tests
├── favicon.png
├── robots.txt
├── sitemap.xml
├── llms.txt
├── package.json
├── .env.example
├── .gitignore
├── README.md
└── SECURITY.md
```

## External Services and Integrations

| Service | Purpose |
| --- | --- |
| Web3Forms | Browser-to-API contact-form delivery (requires a valid `access_key` in HTML) |
| cdnjs | Serves GSAP, ScrollTrigger, and Font Awesome |
| Google Fonts | Serves web typography |
| Thum.io | Conditional fallback if a local portfolio screenshot fails to load |

No analytics trackers, ad pixels, payment gateways, or CRM APIs are embedded in this repository.

## Configuration

### Local Server Port

The development server binds to `127.0.0.1` and defaults to port `8080`. You can override the port with the `PORT` environment variable (see [.env.example](.env.example)):

```bash
PORT=3000 npm run dev
```

### Web3Forms Contact Delivery

The `access_key` input is intentionally left empty (`value=""`) in both `index.html` and `sections/contact.html` for this public repository. Without a key, the form blocks outbound requests, preserves the user's project brief, and displays a clear fallback error banner.

To enable live delivery in your own deployment, add a Web3Forms access key consistently to both files. Note that a static-form Web3Forms key is browser-visible configuration and must never be treated as a privileged server secret.

## Local Development

### Prerequisites

- Node.js 18+ (ES modules support)
- Python 3 + Playwright (optional, for running browser regression tests)

### Run Locally

No `npm install` step is required:

```bash
npm run dev
```

Open **http://localhost:8080** in your browser.

## Build and Testing

### Static Production Build

```bash
npm run build
```

This recreates `dist/` with only the allowlisted public static files (`index.html`, legal/404 pages, `css/`, `js/`, `sections/`, `images/`, `favicon.png`, and crawler metadata). Deploy only the contents of `dist/`.

### Browser Regression Tests

Start the local dev server in one terminal, then run the Playwright suite in another:

```bash
# Terminal 1
npm run dev

# Terminal 2
python tests/contact_form_test.py
```

The test suite mocks `https://api.web3forms.com/submit` and verifies:
1. A missing Web3Forms key blocks the request and preserves the user's brief.
2. A rejected HTTP 400 response preserves the brief and does not claim success.
3. An HTTP 200 response with `success: false` does not claim success.
4. A confirmed HTTP 200 response with `success: true` displays the success confirmation state.

## Security Considerations

- **No secrets in source control:** No API keys, database credentials, or private tokens are stored in this repository.
- **Dev server isolation:** `scripts/dev-server.mjs` binds only to `127.0.0.1`, enforces root-directory path containment, and is strictly for local development—not production hosting.
- **Client-side storage:** `localStorage` stores only the non-sensitive `cookieConsent` flag.
- **Third-party CDNs:** External scripts and fonts loaded from cdnjs and Google Fonts are part of the browser trust boundary.

See [SECURITY.md](SECURITY.md) for security scope and vulnerability reporting instructions.

## Known Limitations & Future Improvements

- Consolidate duplicated markup between `index.html` and `sections/` into a single build-time template pipeline.
- Resolve pre-existing desktop CSS edge cases (case-study modal overlay visibility, featured-card grid gap when filtered out, and desktop hamburger visibility).
- Add Subresource Integrity (SRI) hashes or self-host third-party JS/icon assets.
- Connect the newsletter form to a consent-aware subscription backend.

## License

**All rights reserved.** This repository is published for portfolio and technical evaluation purposes. No open-source license or permission to reuse, redistribute, or create derivative works is granted.
