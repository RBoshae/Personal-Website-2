# Repository Agent Instructions

## Project Overview

This repository contains a professional software engineering portfolio
built using Astro, TypeScript, and CSS.

The application is statically generated and deployed through GitHub Pages.

## Engineering Priorities

Prioritize the following:

1. Correctness
2. Maintainability
3. Accessibility
4. Performance
5. Simplicity
6. Visual consistency

Avoid unnecessary abstractions, dependencies, and complexity.

## Architecture

Respect the existing directory responsibilities.

- `src/components/`: Reusable presentation components.
- `src/data/`: Structured portfolio content.
- `src/layouts/`: Shared page layouts.
- `src/pages/`: Route definitions and page composition.
- `src/styles/`: Global styles and design tokens.
- `src/assets/`: Assets processed during builds.
- `public/`: Static assets served directly.

Keep content separate from presentation where practical.

Do not introduce architectural changes without explaining their purpose.

## Astro Guidelines

- Prefer static rendering.
- Minimize client-side JavaScript.
- Use Astro components for presentation.
- Use shared layouts for common page structure.
- Avoid introducing client-side frameworks unless explicitly approved.
- Preserve compatibility with static GitHub Pages hosting.

## TypeScript Guidelines

- Preserve strict TypeScript checking.
- Prefer explicit types for public interfaces.
- Avoid `any` unless justified.
- Use typed data structures for portfolio content.
- Prefer readable implementations over clever solutions.
- Do not suppress diagnostics simply to pass validation.

## Styling Guidelines

- Reuse existing CSS design tokens.
- Maintain the established visual design system.
- Prefer component-scoped styles.
- Avoid duplicating global styles.
- Avoid unnecessary hardcoded colors and spacing.
- Support desktop, tablet, and mobile layouts.

## Accessibility

- Use semantic HTML.
- Maintain keyboard navigation.
- Preserve visible focus indicators.
- Maintain sufficient color contrast.
- Use appropriate heading hierarchy.
- Respect reduced-motion preferences.
- Provide meaningful alternative text for informative images.

## Content Integrity

- Do not fabricate employment history.
- Do not fabricate project accomplishments.
- Do not invent performance metrics.
- Do not invent technical experience.
- Clearly identify missing information or placeholders.

## Dependencies

- Prefer existing dependencies.
- Avoid adding packages for trivial functionality.
- Explain why new dependencies are necessary.
- Maintain the npm lockfile when dependencies change.

## Validation

Before considering a change complete, run:

```bash
npm run validate
```

Report any errors, warnings, or unresolved issues.

Do not claim validation succeeded unless it was actually executed.

For visual changes, inspect the affected pages at relevant viewport sizes.

## Git Operations

The repository owner manages Git commits and pushes.

Do not perform the following without explicit authorization:

- Create commits
- Push branches
- Merge branches
- Rebase branches
- Delete branches
- Create or delete tags
- Rewrite Git history
- Open or merge pull requests
- Trigger production deployments

Provide suggested commit messages when appropriate.

## Change Management

- Keep changes focused on the requested task.
- Avoid unrelated refactoring.
- Preserve existing functionality.
- Review existing implementations before replacing them.
- Identify risks and tradeoffs.
- Report modified files.
- Report outstanding issues.

## Definition of Done

A task is complete when:

- Requested functionality is implemented.
- Existing functionality is preserved.
- Architectural boundaries are respected.
- Validation succeeds.
- Relevant documentation is updated.
- Outstanding limitations are disclosed.