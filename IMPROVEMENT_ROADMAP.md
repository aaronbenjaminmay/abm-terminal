# Improvement Roadmap

This roadmap turns the current audit into a phased plan for evolving the terminal-style personal site. The intent is to preserve what already works, improve the experience iteratively, and avoid a premature rebuild.

## Phase 1: Stabilize And Clean Up

### Goal

Make the existing site safer, cleaner, more accessible, and easier to maintain without changing the core interaction model.

### Why It Matters

The current site has a strong concept and a small codebase. Before adding more terminal features, the foundation should be reliable: content should not drift, images should be accessible, fragile markup should be reduced, and obvious rough edges should be handled.

### Specific Tasks

1. Add meaningful alt text to all project images.
2. Replace inline project image/link styles with reusable CSS classes.
3. Add an accessible label to the hidden terminal input.
4. Add a semantic page structure, including a `main` region.
5. Add or improve visible focus states for links and interactive elements.
6. Add `prefers-reduced-motion` support for the blinking cursor.
7. Fix duplicate `#live-input` usage by using a class or instance-scoped reference.
8. Decide whether `content.json` should be wired in or removed for now.
9. Make unknown command feedback more helpful, even before a full command registry exists.
10. Review external image URLs and document whether they are temporary or production-ready.

### Risk Level

Low. These are mostly markup, styling, accessibility, and hygiene improvements. The only slightly delicate item is changing prompt markup because it touches the live input illusion.

### Recommended Order

1. Add image alt text.
2. Add input label and semantic structure.
3. Add reduced-motion and focus CSS.
4. Replace inline styles with classes.
5. Fix duplicate `live-input` IDs.
6. Improve unknown command copy.
7. Decide the fate of `content.json`.

### Files Likely To Change

- `index.html`
- `style.css`
- `script.js`
- `content.json`
- `TECH_DEBT.md`
- `CURRENT_ARCHITECTURE.md`

## Phase 2: Improve The Terminal Experience

### Goal

Make the terminal interaction feel more discoverable, keyboard-native, responsive, and satisfying while keeping the interface simple.

### Why It Matters

Right now the site looks like a terminal and accepts commands, but it does not yet behave like a rich terminal experience. Better help, command recovery, keyboard history, and mobile affordances will make the concept feel intentional rather than decorative.

### Specific Tasks

1. Expand `help` into grouped command output with short descriptions.
2. Add aliases for common visitor intent, such as `work`, `portfolio`, `email`, `cls`, and `home`.
3. Add empty-command handling with a light system-style response.
4. Add typo suggestions for unknown commands.
5. Add Up/Down arrow command history.
6. Add optional Tab autocomplete after command definitions are centralized.
7. Improve `projects` output with clearer project summaries and exact commands.
8. Add mobile-friendly command shortcuts only if they still feel terminal-native.
9. Improve scroll behavior for long project outputs.
10. Add a concise first-run hint or system line that reinforces `help`.

### Risk Level

Low to medium. Help copy and aliases are low-risk. Command history, autocomplete, and scroll behavior require more careful testing because they affect the core input loop.

### Recommended Order

1. Improve `help`, `projects`, and unknown command responses.
2. Add aliases.
3. Add empty-command handling.
4. Add command history.
5. Improve mobile command entry.
6. Add autocomplete.

### Files Likely To Change

- `script.js`
- `style.css`
- `index.html`
- `TERMINAL_EXPERIENCE_GUIDELINES.md`
- `TECH_DEBT.md`

## Phase 3: Improve Architecture

### Goal

Organize commands, content, and templates so the site can grow without turning into a tangle of one-off conditionals and duplicated copy.

### Why It Matters

The current code is fine for a tiny prototype, but each new command will increase duplication unless command behavior has a small source of truth. The goal is not heavy abstraction. The goal is just enough structure to support help, aliases, project content, suggestions, and future expansion.

### Specific Tasks

1. Create a lightweight command registry.
2. Give each command metadata: name, aliases, description, category, handler, and optional hidden flag.
3. Make `help` and command suggestions read from the registry.
4. Decide on the content model:
   - Option A: Use `content.json` as the source for simple copy and project metadata.
   - Option B: Remove `content.json` until content complexity justifies a data file.
5. Separate command dispatch from output rendering.
6. Create reusable output helpers for plain text, system messages, links, and project entries.
7. Normalize project templates with consistent classes and structure.
8. Consider moving project data into structured content while keeping rich HTML only where needed.
9. Add a minimal local development note or script only if it helps publishing and previewing.

### Risk Level

Medium. This phase changes internal structure and could accidentally affect command behavior. It should be done after Phase 1 fixes and with careful manual testing after each step.

### Recommended Order

1. Introduce the command registry without changing visible behavior.
2. Move existing text commands into registry metadata.
3. Move project commands into registry handlers.
4. Connect `help` to registry metadata.
5. Resolve `content.json`.
6. Clean up project template structure.

### Files Likely To Change

- `script.js`
- `content.json`
- `index.html`
- `style.css`
- `CURRENT_ARCHITECTURE.md`
- `DEVELOPMENT_GUIDELINES.md`

## Phase 4: Add Personality And Polish

### Goal

Deepen the authored terminal feel with playful, memorable interactions that still communicate clearly.

### Why It Matters

The site's strongest asset is its voice. Once the core UX and architecture are stable, polish can make the experience feel designed, personal, and worth exploring without making it harder to use.

### Specific Tasks

1. Add hidden Easter egg commands.
2. Add system-style responses for common moments, such as empty input, typos, project loading, and contact reveal.
3. Add short, skippable typing or loading effects for selected outputs.
4. Add `prefers-reduced-motion` support for all new motion.
5. Improve project storytelling with clearer challenge, role, process, and outcome sections.
6. Add richer terminal-flavored project commands, such as `open nameshame`, `credits warped`, or `case nameshame`.
7. Add a boot sequence only if it is fast or skippable.
8. Add visual details like status lines, command timestamps, or prompt states if they improve comprehension.
9. Consider subtle audio only as opt-in.

### Risk Level

Medium. Polish can easily become friction. Effects should be introduced carefully and tested against usability, accessibility, and mobile behavior.

### Recommended Order

1. Improve project storytelling copy and structure.
2. Add system-style response language.
3. Add a small number of Easter eggs.
4. Add short motion effects with reduced-motion support.
5. Explore optional deeper terminal metaphors.

### Files Likely To Change

- `script.js`
- `style.css`
- `index.html`
- `content.json` if retained
- `TERMINAL_EXPERIENCE_GUIDELINES.md`

## Phase 5: Prepare For Publishing

### Goal

Make the site ready to publish, share, maintain, and measure without compromising performance or privacy.

### Why It Matters

A personal site needs to be easy to deploy and resilient when shared. Publishing work should cover metadata, performance, asset ownership, basic documentation, privacy choices, and a version-controlled workflow.

### Specific Tasks

1. Initialize Git or confirm the real repository location.
2. Add a `README.md` with project purpose, local preview instructions, file structure, and deployment notes.
3. Choose a static hosting path.
4. Add page metadata:
   - Description
   - Open Graph title and image
   - Social preview metadata
   - Favicon
5. Review and localize production-critical images.
6. Compress or resize project images where needed.
7. Add a performance pass for image loading and layout stability.
8. Add a privacy-conscious analytics decision:
   - No analytics
   - Server-side/static host analytics
   - Lightweight privacy-first analytics
9. Add deployment documentation.
10. Final smoke test on desktop and mobile.

### Risk Level

Low to medium. Metadata and docs are low-risk. Asset changes and deployment setup need care because they can affect loading and production behavior.

### Recommended Order

1. Set up Git.
2. Add `README.md`.
3. Add SEO/social metadata and favicon.
4. Choose deployment host.
5. Localize and optimize assets.
6. Make analytics/privacy decision.
7. Deploy and smoke test.

### Files Likely To Change

- `README.md`
- `index.html`
- `style.css`
- `assets/` if added
- Deployment config files if needed
- Existing documentation files

## Recommended First Implementation Task

Start with Phase 1 accessibility and hygiene: add meaningful alt text for project images, add an accessible label to the hidden input, and add reduced-motion handling for the blinking cursor.

This is small, safe, and high-value. It improves real usability immediately, does not require architectural changes, and gives the project a cleaner baseline before deeper terminal behavior is added.

