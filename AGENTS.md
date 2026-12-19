## Communication
- Always communicate with the user in Ukrainian, even when the prompt is written in English.
- Keep code, file names, variables, component names, technical terminology, and software UI labels in English.
- Do not translate existing website content unless explicitly requested.
- Explain technical decisions clearly and concisely for a designer who is not a professional developer.

## Project workflow
- Preserve the existing brand identity, typography, colors, design tokens, and project configuration.
- Use .input/ wireframes for information only. Never copy their styles, layout, or visual decisions.
- Do not redesign elements or invent visual directions without approval.
- Prefer simple, reusable Astro components and maintainable code.
- Use the versions in package.json and package-lock.json. Upgrade only on request.
- Avoid unnecessary packages and dependencies.
- Inspect relevant existing files before making changes.
- For architecture or analysis tasks, provide a plan before implementation.
- Do not modify files when the user requests analysis only.
- After code changes, run available relevant checks and report the results.
- Summarize changes and any unresolved issues in Ukrainian.

## Project boundaries
- Only modify files inside F:\Work\Dev\volum. Treat all other projects, including F:\Work\Dev\volum.splash, as read-only.
- Use volum.splash as the source for all styles, including Pliant, colors, themes, spacing and responsive rules. Extend them as needed while preserving the brand.
- Keep .input/ local and out of Git and public assets.

## Local review and release
- Batch edits locally for review on localhost. Local commits are checkpoints only.
- Never push, publish, change remote settings or trigger deployment without explicit user approval for that specific reviewed batch. Approval expires after release. Further changes require fresh approval.
- Before release check git status, outgoing changes, build, site and base path. Verify the published URL afterwards.
