# Current Architecture

## Summary

This is a static, dependency-free website. It runs directly in the browser with plain HTML, CSS, and JavaScript. There is no client-side router, server, bundler, module system, package manifest, test runner, or deployment configuration in the repository.

## Entry Point

`index.html` is the document entry point. It defines:

- Page metadata
- Stylesheet link to `style.css`
- Main `.terminal` container
- ASCII nameplate
- Intro copy
- `#output` container
- Hidden `#input` field
- Mobile tap bar
- Project templates
- Inline `focusInput()` helper
- Script link to `script.js`

## Styling System

Styling is plain CSS in `style.css`.

Current conventions:

- Dark gray page background
- Monospace font throughout
- Green terminal text
- Cyan ASCII art
- Blue-gray command response text
- Yellow command highlights
- Blinking block cursor animation
- Responsive ASCII sizing for small screens
- Fixed mobile tap bar under `600px`

There are no CSS custom properties yet. Colors and spacing are repeated as raw values.

## JavaScript Structure

`script.js` is responsible for all interaction.

Main elements:

- `input`: hidden text input used for real keyboard entry
- `output`: visible terminal output container
- `commands`: object mapping command names to text responses
- `appendText(text)`: appends text output as a paragraph
- `appendTemplate(templateId)`: clones an HTML template into the output
- `handleCommand(cmd)`: dispatches commands
- `addPromptLine(cmd = '')`: appends a new visible prompt line
- `scrollToBottom()`: scrolls the page after output changes
- Input listeners for typed text and Enter key
- Document click listener to refocus input

## Command Architecture

Commands are currently split across two patterns:

- Simple text commands live in the `commands` object.
- Project commands are handled as explicit `if/else` branches that clone HTML templates.

This is workable at the current size, but it will become harder to maintain as more commands, aliases, project pages, and Easter eggs are added.

Preferred future direction:

- Keep a single command registry.
- Give each command metadata: name, aliases, summary, handler, discoverability, and optional category.
- Let `help` and autocomplete read from the registry.
- Keep authored output separate from command dispatch logic where practical.

## Routing And Navigation

There is no URL routing. Navigation is simulated through terminal commands and appended output.

Current behavior:

- The page URL does not change when a command runs.
- Project content appears inline in the terminal history.
- `clear` removes output and starts a fresh prompt.

This fits the terminal concept, but future work may need optional deep links for portfolio sharing. If deep links are added, they should complement commands rather than replace them.

## Content Model

There are two content sources:

- `script.js`: command copy for `help`, `about`, `contact`, and `projects`
- `index.html`: project templates for Name Shame and Warped Tour
- `content.json`: duplicate `about` and `contact` content, currently unused

This split should be cleaned up iteratively. Do not move everything into a large content system until the project needs it. A small command/content registry would be enough for the next phase.

## Terminal UI Implementation

The visible prompt is not the actual input field. The real `<input>` is visually hidden off-screen. As the visitor types, JavaScript copies the input value into a visible `#live-input` span inside the latest prompt line.

When Enter is pressed:

1. The current input value is trimmed.
2. The real input is cleared.
3. The active cursor is removed.
4. A completed prompt line is appended.
5. The command handler appends output.
6. A new prompt line with a blinking cursor is appended.
7. The page scrolls to the bottom.

This illusion is effective and should be preserved, but the accessibility and state management need improvement.

## Deployment

No deployment configuration is present.

The current site can be served as static files by any static host, including GitHub Pages, Netlify, Vercel, Cloudflare Pages, or a simple web server. Before deployment, external images and content ownership should be reviewed.

## Risks In The Current Architecture

- Accessibility issues from the hidden input and non-semantic live terminal output.
- Duplicate content between `script.js` and `content.json`.
- Inline styles in project templates.
- Hotlinked project images may break or load slowly.
- No alt text on several project images.
- No Git repository in the current folder.
- No automated checks.
- No command registry metadata, which limits discoverability.

## Architecture Guidance

Stay small for now. The site does not need a framework simply because it has interactive behavior. Add structure inside the existing static approach first:

- Introduce a command registry.
- Move repeated colors into CSS custom properties.
- Give project output a consistent component-like HTML pattern.
- Add progressive enhancement for command history and autocomplete.
- Add documentation and lightweight checks before adding build tooling.

