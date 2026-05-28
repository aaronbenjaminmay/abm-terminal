# Technical Debt And Improvement Priorities

## Immediate Fixes

1. Add missing image alt text.
   - Why it matters: project images currently carry important portfolio context that screen reader users may miss.

2. Replace inline styles in project templates with CSS classes.
   - Why it matters: repeated inline styles make future visual changes slower and easier to miss.

3. Decide what to do with `content.json`.
   - Why it matters: it currently duplicates command content but is not used, which creates drift risk.

4. Add an accessible label to the hidden input.
   - Why it matters: the real input drives the whole experience and should be understandable to assistive technology.

5. Improve unknown-command feedback.
   - Why it matters: "Command not found" is accurate but does not help visitors recover.

6. Initialize Git or confirm the intended repository location.
   - Why it matters: future work should have history, rollback, and review.

## Terminal UX Improvements

1. Centralize command definitions.
   - Why it matters: `help`, aliases, autocomplete, and suggestions should all come from one command registry.

2. Add command history with Up/Down arrows.
   - Why it matters: it is expected terminal behavior and makes exploration easier.

3. Add command aliases.
   - Why it matters: aliases like `work`, `portfolio`, `email`, and `cls` reduce friction.

4. Add helpful suggestions for unknown commands.
   - Why it matters: typo recovery makes the interface feel smarter and less brittle.

5. Add optional Tab autocomplete.
   - Why it matters: it rewards keyboard-first users and reinforces the terminal model.

6. Add a richer `help` output.
   - Why it matters: help should teach the interface, not merely list words.

7. Add project output consistency.
   - Why it matters: projects should feel like authored terminal case studies rather than pasted page sections.

## Accessibility Improvements

1. Add a semantic main region.
   - Why it matters: assistive technology users need a clear page landmark.

2. Use an appropriate live region for terminal output.
   - Why it matters: command responses should be announced without creating noise.

3. Respect `prefers-reduced-motion`.
   - Why it matters: blinking and future typing effects should be adjustable for motion-sensitive users.

4. Improve focus management.
   - Why it matters: the hidden input model can be disorienting if focus behavior is unclear.

5. Ensure all links have visible focus states.
   - Why it matters: keyboard users need to see where they are.

6. Check color contrast for all terminal colors.
   - Why it matters: terminal styling should remain readable, not just atmospheric.

## Technical Debt

1. Command logic is hard-coded in conditional branches.
   - Recommendation: introduce a small command registry before adding many more commands.

2. Content is split between JavaScript, HTML templates, and unused JSON.
   - Recommendation: choose a single source of truth for command copy and project metadata.

3. Project templates use external hotlinked images.
   - Recommendation: move production-critical media into local assets or a controlled CDN.

4. Prompt markup is built with `innerHTML`.
   - Recommendation: use DOM creation for dynamic text where possible, especially when adding richer input behavior.

5. There are duplicate IDs for `live-input` over time.
   - Recommendation: use a class or unique instance reference for prompt input spans.

6. There is no automated validation.
   - Recommendation: add lightweight checks only when the project has enough structure to benefit from them.

## Content And Portfolio Improvements

1. Add clearer project case-study structure.
   - Why it matters: the terminal can be playful while still explaining client, challenge, role, process, and outcome.

2. Add a stronger professional summary command.
   - Why it matters: visitors should quickly understand Aaron's role and value.

3. Expand `contact`.
   - Why it matters: email is useful, but social or portfolio links may help different visitor intents.

4. Add `resume` or `cv` command if appropriate.
   - Why it matters: hiring and collaboration paths should be easy to find.

5. Add project index metadata.
   - Why it matters: more projects will need consistent naming, summaries, and commands.

## Experimental Ideas

1. Boot sequence.
   - A short, skippable startup sequence could establish mood and introduce commands.

2. File-system metaphor.
   - Commands like `ls`, `cd projects`, and `cat about.txt` could deepen the terminal illusion.

3. Easter eggs.
   - Hidden commands can add personality without blocking core content.

4. Interactive project inspection.
   - Commands like `open nameshame`, `case nameshame`, or `credits warped` could reveal layered content.

5. Theme modes.
   - Alternate terminal color schemes could add delight if contrast remains strong.

## Nice-To-Have Polish

1. Add local favicon and metadata.
2. Add Open Graph preview tags.
3. Add local project image assets.
4. Add link styling and focus polish.
5. Add small footer or system status line.
6. Add copy polish for consistency and clarity.
7. Add lightweight analytics only if privacy and performance expectations are clear.

## Priority Order

Recommended order for the next phase:

1. Accessibility and hygiene fixes.
2. Command registry and discoverability improvements.
3. Command history and autocomplete.
4. Project content structure.
5. Mobile refinement.
6. Experimental terminal depth.

