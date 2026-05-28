# Development Guidelines

## Working Agreement

This project should evolve through small, intentional improvements. Do not make major changes without explaining the risk, tradeoff, and reason first. Preserve working behavior unless there is a clear product, accessibility, or maintainability reason to change it.

Treat the site like a real product with a strong creative direction.

## Code Organization

Current files are intentionally simple:

- `index.html`: document structure and project templates
- `style.css`: visual design and responsive rules
- `script.js`: terminal behavior and command handling
- `content.json`: currently unused content data

Near-term organization should stay close to this model. Prefer improving the current files before introducing a framework or build system.

Only add folders when there is a real need, such as:

- `assets/` for local images and media
- `docs/` if documentation grows beyond root-level project docs
- `data/` if command or portfolio content becomes structured

## Component And Naming Rules

There is no component framework yet, so use consistent HTML/CSS naming.

- Use clear class names tied to purpose, such as `.terminal`, `.prompt-line`, `.terminal-output`, `.project-output`.
- Avoid names based only on color or appearance.
- Keep IDs for unique JavaScript hooks.
- Prefer reusable classes for repeated output patterns.
- Avoid inline styles in new markup.

If a framework is introduced later, components should be named by role:

- `Terminal`
- `PromptLine`
- `CommandOutput`
- `ProjectOutput`
- `CommandHelp`

## Command Architecture

New commands should be added through a shared registry rather than one-off branches.

A command definition should eventually include:

- `name`
- `aliases`
- `description`
- `category`
- `handler`
- `hidden` for Easter eggs

`help`, autocomplete, unknown-command suggestions, and project listings should all read from the same source of truth.

Avoid spreading command names across HTML, JavaScript, and documentation without a reason.

## Routing And Navigation

The command line is the primary navigation model.

Rules:

- Do not replace command navigation with conventional nav unless there is a strong reason.
- If deep links are added, they should map into terminal commands.
- Project URLs, if added, should still render as terminal output.
- Browser history should never break the terminal illusion.

## Styling Conventions

- Keep the terminal aesthetic direct and legible.
- Use CSS custom properties before adding a styling library.
- Keep color contrast high.
- Avoid inline styles in new content.
- Keep spacing predictable.
- Keep terminal text readable at mobile sizes.
- Do not add decorative effects that make output harder to scan.

Recommended next styling cleanup:

- Define color tokens in `:root`.
- Add classes for prompt user, prompt path, cursor, links, project media, and project blocks.
- Add reduced-motion handling for cursor and future effects.

## Animation And Motion Rules

- Motion should be fast.
- Motion should communicate state or add delight.
- Motion should never block access to content.
- Any repeated animation should respect `prefers-reduced-motion`.
- Typewriter effects should be reserved for short lines or be skippable.

## Accessibility Requirements

Every future change should consider:

- Keyboard access
- Screen reader behavior
- Focus management
- Color contrast
- Image alt text
- Reduced motion
- Mobile touch targets
- Semantic structure

Before shipping meaningful UI changes, manually test:

- Can the site be used with only the keyboard?
- Can the input be focused after clicking or tapping?
- Does `help` explain how to proceed?
- Are links reachable and understandable?
- Are important images described?
- Does the layout hold at narrow widths?

## Responsive Behavior

- Design mobile behavior intentionally.
- Keep the prompt and input usable on narrow screens.
- Avoid horizontal scrolling except for ASCII art where it is intentional.
- Keep project images fluid.
- Ensure fixed mobile controls do not cover terminal output.
- Consider shorter ASCII or alternate identity treatment for very small screens if needed.

## File Hygiene

- Keep files focused and readable.
- Remove unused content when its replacement is confirmed.
- Do not duplicate content across files unless there is a reason.
- Prefer local assets over hotlinked assets for production-critical media.
- Keep documentation updated when architecture or command behavior changes.
- Avoid unnecessary dependencies.

## Documentation Expectations

Update documentation when changes affect:

- Available commands
- Architecture
- Terminal interaction patterns
- Accessibility standards
- Deployment process
- Content model
- Known technical debt

Documentation should explain why decisions matter, not just what changed.

## Git Workflow

This folder is not currently a Git repository. Before larger work begins, initialize or move the project into Git.

Recommended workflow:

- Work in small commits.
- Use descriptive commit messages.
- Keep documentation changes separate from behavior changes when practical.
- Do not mix large refactors with feature work.
- Review current behavior before changing terminal interaction code.
- Preserve working functionality unless the change intentionally replaces it.

## Change Management

For small fixes, proceed iteratively.

For larger changes, explain:

- What problem is being solved
- What files will likely change
- What user-facing behavior may change
- What risks exist
- How the change will be verified

Major changes include:

- Adding a framework
- Adding a build system
- Replacing the command engine
- Changing the visual identity
- Changing content structure
- Adding routing
- Reworking mobile interaction

