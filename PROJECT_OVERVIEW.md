# Project Overview

## Purpose

This project is a personal website for Aaron May built around an authored, interactive terminal experience. The site should feel like a usable command-line interface with personality, not a conventional portfolio wearing a terminal skin.

The current version already establishes the core creative direction: a dark terminal surface, ASCII identity treatment, command input, command output, project templates, and a playful voice. Future work should deepen that interaction model while preserving the site's directness and charm.

## Current Stack

- HTML: `index.html`
- CSS: `style.css`
- JavaScript: `script.js`
- Content data: `content.json`
- Frameworks: none
- Package manager: none
- Build tooling: none
- Routing: none; the site is a single static HTML page
- Deployment setup: no deployment configuration is currently present
- Version control: this folder is not currently a Git repository

## Current File Structure

```text
.
├── content.json
├── index.html
├── script.js
└── style.css
```

## How The Site Works Today

The page loads a terminal-like container with a large ASCII nameplate, introductory copy, an output area, and a hidden text input.

`script.js` manages a small command registry. When the visitor types into the hidden input, the visible prompt line mirrors the typed text. Pressing Enter appends the entered command to the output, runs the matching command handler, appends a response or project template, then creates a new prompt line.

The project pages are not separate routes. They are HTML `<template>` elements in `index.html` that get cloned into the terminal output when a matching command is entered.

## Existing Commands

- `help`: shows available commands
- `about`: shows biography copy
- `projects`: lists available projects
- `contact`: shows email address
- `clear`: clears terminal output
- `nameshame`: renders the Name Shame project template
- `warped`: renders the Warped Tour project template

## What Is Working Well

- The creative direction is clear immediately.
- The command-first interaction is already present.
- The hidden input plus visible prompt creates a convincing terminal illusion.
- The ASCII art gives the page a strong authored identity.
- The tone has personality and does not feel generic.
- The site has very low technical overhead.
- The code is small enough to understand quickly.
- Project details can already be expanded through terminal commands.
- Mobile has at least one intentional affordance through the tap-to-type bar.

## What Should Be Preserved

- The terminal-first framing.
- The single-screen, keyboard-led interaction model.
- The playful, direct voice.
- The feeling that commands reveal authored content.
- The low-dependency static-site simplicity, unless there is a clear reason to add tooling.
- The use of terminal output as the primary navigation and storytelling surface.

## Current Gaps

- `content.json` duplicates some command content but is not currently used.
- Commands are hard-coded in `script.js`, while richer project content lives in HTML templates.
- There is no command history, autocomplete, aliases, or keyboard shortcut support beyond Enter.
- Discoverability relies almost entirely on the intro line and `help`.
- Accessibility needs work, especially around the hidden input, output announcements, image alt text, and semantic structure.
- Mobile usability is basic and may be awkward for longer terminal sessions.
- Project images are hotlinked from external sources.
- There is no local test, lint, formatting, build, or deployment workflow.
- There is no Git history in the current folder.

## Product Direction

The right next step is not a rewrite. The right next step is to turn the existing interaction into a more complete terminal system:

- Make commands easier to discover.
- Make output feel more authored and responsive.
- Add keyboard affordances that users expect from terminals.
- Improve accessibility without flattening the aesthetic.
- Organize command and content data so future sections are easy to add.
- Keep the code simple until complexity earns a new structure.

