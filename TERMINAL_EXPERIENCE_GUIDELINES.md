# Terminal Experience Guidelines

## Experience Goal

This site should feel like an authored interactive terminal: fast, responsive, command-driven, expressive, and useful. The terminal aesthetic can be bold and heavy-handed, but usability cannot suffer.

The user should quickly understand who Aaron is, what he does, what he has made, and how to explore more.

## Core Principles

### 1. Real Interface, Not Gimmick

Terminal styling should support interaction, not just decoration. Commands should behave predictably. Output should be readable. The visitor should feel like they are using a designed interface with its own rules.

### 2. Commands Should Be Discoverable

No important content should be hidden behind a command the visitor cannot reasonably discover. `help` should be useful, current, and organized. Future enhancements should include aliases, suggestions for unknown commands, and visible hints where appropriate.

### 3. Fast And Satisfying

Interactions should feel immediate. Typing, command submission, clear, history navigation, and output rendering should be snappy. Any typing or loading effects should be short, skippable, and respectful of reduced-motion preferences.

### 4. Authored Voice

System messages, error states, command responses, and Easter eggs should sound intentional. The voice can be funny, warm, weird, and direct, but it still needs to communicate clearly.

### 5. Portfolio Clarity Still Matters

The terminal is the interface, not the final goal. The site still needs to make Aaron's role, strengths, project history, contact path, and creative point of view easy to understand.

### 6. Keyboard First, Not Keyboard Only

The primary experience should reward keyboard use. Mouse and touch users still need clear ways to focus, navigate, recover, and discover commands.

### 7. Accessible By Design

Terminal aesthetics are not a reason to ship inaccessible UI. Color contrast, focus behavior, screen reader output, image descriptions, semantic structure, reduced motion, and mobile ergonomics are part of the creative quality.

## Command Design

Every command should have:

- A clear name
- Optional aliases
- A short help description
- A predictable output format
- A reason to exist
- Friendly handling for empty or invalid input

Important commands should avoid obscure naming. Easter eggs can be obscure, but core navigation cannot.

Recommended command categories:

- Core: `help`, `about`, `projects`, `contact`, `clear`
- Project: `nameshame`, `warped`
- Navigation helpers: `home`, `back`, `open`
- Utility: `history`, `commands`
- Personality: small Easter eggs that do not block important content

## Prompt And Input Rules

- Keep the prompt visually consistent.
- Preserve the `visitor@ABMv01:~$` identity unless there is a deliberate product reason to change it.
- Support Enter as the primary submit action.
- Add Up/Down command history before adding more advanced terminal behavior.
- Consider Tab autocomplete once the command registry is centralized.
- Keep focus recovery simple: clicking or tapping the terminal should focus input.
- Empty commands should produce a gentle response or a fresh prompt, not a confusing error.

## Output Rules

- Output should look like terminal output, but it may include rich content when useful.
- Project output should be structured consistently: title, context, description, media, links.
- Long output should be scannable.
- Errors should help the visitor recover by suggesting nearby commands.
- `clear` should be instant and should not remove the page's ability to recover or show help.

## Motion And Effects

Motion should create delight without slowing exploration.

Recommended:

- Blinking cursor
- Brief typed-output effect for short system messages
- Fast loading indicators for project reveals
- Subtle command echo states

Avoid:

- Long forced typewriter effects
- Animations that delay access to content
- Constant glitching that reduces readability
- Motion without `prefers-reduced-motion` support

## Discoverability

Minimum discoverability requirements:

- Intro tells visitors to type `help`.
- `help` lists all core commands.
- `projects` lists all project commands.
- Unknown commands suggest `help` and, when possible, the closest valid command.
- Mobile users see a clear way to begin typing.

Future options:

- `commands` command
- Tab completion
- Command suggestions
- Short boot sequence that introduces the interface
- Footer-like hint after inactivity

## Accessibility Requirements

- Maintain strong color contrast.
- Do not rely on color alone to communicate meaning.
- Give meaningful alt text to content images.
- Use semantic landmarks where possible.
- Ensure the input has an accessible label.
- Use an appropriate live region for terminal output.
- Respect `prefers-reduced-motion`.
- Keep keyboard focus reliable and visible where applicable.
- Make links identifiable and keyboard reachable.
- Ensure mobile tap targets are large enough.

## Mobile Behavior

Mobile should feel intentionally adapted, not merely squeezed.

- Keep ASCII art from breaking the layout.
- Keep the tap-to-type affordance visible but not intrusive.
- Avoid forcing the user to type too much for core exploration.
- Consider tappable command chips only if they preserve the terminal feel.
- Ensure project images scale cleanly.
- Leave enough bottom padding for fixed mobile controls.

## Personality And Easter Eggs

Personality is a feature. It should appear in:

- Command responses
- Unknown command handling
- Project intros
- Contact copy
- Optional Easter eggs
- Loading or boot messages

Rules:

- Do not let jokes obscure important information.
- Keep professional credibility visible.
- Make Easter eggs additive, not required.
- Avoid hostile errors; playful is good, punishing is not.

## Measuring Success

The terminal experience is working when a first-time visitor can:

- Understand what the site is within a few seconds.
- Discover available commands without frustration.
- View projects easily.
- Learn who Aaron is and what he does.
- Contact him.
- Enjoy the voice and interaction without fighting the UI.

