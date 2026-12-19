# Rick Boshae — Professional Portfolio

A professional portfolio showcasing my software engineering experience,
technical expertise, and personal engineering projects.

## Technology Stack

- Astro
- TypeScript
- HTML5
- CSS3
- Node.js
- GitHub Actions
- GitHub Pages

## Getting Started

### Prerequisites

- Node.js 22
- npm
- Git

### Installation

```bash
npm ci
```

### Local Development

```bash
npm run dev
```

To expose the development server to other devices on the network:

```bash
npm run dev -- --host 0.0.0.0
```

The development server runs on port 4321 by default.

## Available Commands

| Command | Description |
| --- | --- |
| `npm ci` | Install locked dependencies |
| `npm run dev` | Start the development server |
| `npm run check` | Run static analysis and type checking |
| `npm run build` | Generate the production website |
| `npm run preview` | Preview the production build |
| `npm run validate` | Run type checking and production build |

## Project Structure

```text
.
├── .github/workflows/    # CI/CD workflows
├── public/               # Static assets
├── src/
│   ├── assets/           # Build-processed assets
│   ├── components/       # Reusable UI components
│   ├── data/             # Structured portfolio content
│   ├── layouts/          # Shared page layouts
│   ├── pages/            # File-based routes
│   └── styles/           # Global styles and design tokens
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Architecture

The website uses Astro's static site generation architecture.

Design principles:

- Minimal client-side JavaScript
- Reusable components
- Separation of content and presentation
- Strong TypeScript typing
- Responsive and accessible interfaces
- Performance-oriented implementation
- Automated validation and deployment

## Content Management

Portfolio content is maintained in structured TypeScript files.

| File | Responsibility |
| --- | --- |
| `src/data/site.ts` | Site-wide metadata |
| `src/data/experience.ts` | Professional experience |
| `src/data/projects.ts` | Engineering projects |
| `src/data/skills.ts` | Technical expertise |

### Blog

Add a Markdown file such as `src/content/blog/build-notes.md` for `/blog/build-notes/`. The index and adjacent article links update automatically.

```md
---
title: Build notes
description: How I investigated a slow build.
topic: Tooling
date: 2026-12-19
---

Start the article here.
```

Use a unique lowercase, hyphenated filename, ISO publication date, relative images in `./images/` with alt text, and fenced code blocks with a language. Set `archived: true` for early notes. Reserve `legacyPath` for the original Gatsby filename without its extension. See the [migration inventory](docs/blog-migration.md).

## Development Workflow

1. Create a feature or fix branch.
2. Implement the changes.
3. Run `npm run validate`.
4. Review the changes.
5. Commit and push the branch.
6. Open a pull request into `source`.

## Deployment

The website is deployed to GitHub Pages using GitHub Actions.

The deployment pipeline:

1. Installs dependencies.
2. Performs static analysis.
3. Generates the production website.
4. Verifies deployment artifacts.
5. Publishes the website from the production branch.

Production branch: `source`

## Project History

This website was originally implemented using Gatsby and was
subsequently migrated to Astro.

The original implementation is preserved under the `legacy-gatsby` tag.

## Author

Rick Boshae

Software Engineer