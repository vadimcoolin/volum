## Communication
- Always communicate with the user in Ukrainian, even when the prompt is written in English.
- Keep code, file names, variables, component names, technical terminology, and software UI labels in English.
- Do not translate existing website content unless explicitly requested.
- Explain technical decisions clearly and concisely for a designer who is not a professional developer.

## Project workflow
- Preserve the existing brand identity, typography, colors, design tokens, and project configuration.
- Preserve the exact English copy and section order from .input/ wireframes. Start with the indicated block types and content grouping. Build the styling with Volum tokens. Alternative compositions can be explored after reviewing the first version.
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
- Only modify files inside the active Volum checkout. The Windows checkout is F:\Work\Dev\volum. On macOS, use the root of the cloned Volum repository. Treat all other projects, including volum.splash, as read-only.
- Use volum.splash as the source for all styles, including Pliant, colors, themes, spacing and responsive rules. Extend them as needed while preserving the brand.
- Keep .input/ local and out of Git and public assets.

## Local review and release
- Continue development on `dev`. GitHub Pages serves the `main` branch at https://coolin.cc/volum/ and the `dev` preview at https://coolin.cc/volum/dev/. The preview has `noindex`.
- Batch edits locally for review on localhost. Local commits are checkpoints only.
- Keep screenshot sets under .review/<variant>--<short-sha>/. Capture 1440, 768 and 390px at matching viewport sizes and theme for comparisons. Include <variant> in the commit subject and screenshot names. .review/ stays out of Git.
- Never push, publish, change remote settings or trigger deployment without explicit user approval for that specific reviewed batch. Approval expires after release. Further changes require fresh approval.
- Before release check git status, outgoing changes, build, site and base path. Verify the published URL afterwards.
- A push to `dev` builds the preview and triggers the Pages workflow, which publishes it alongside the current `main`. For a main-only release, run `deploy.yml` on `main`.

## Forms
- The contact and associate forms prepare a draft in the visitor's email app. GitHub Pages has no form submission backend. The hidden field and duplicate-click checks only run in the browser. Incoming spam is handled by the mailbox filter.
- Use the Astro dev-only contact test endpoint and `/?contact-test=error#contact` to check success and failure. Use synthetic data and intercept mail drafts when testing. The public site must not expose the local test endpoint.

## Design system
- Use one global theme. The switch cycles Black, Light, Red. From Our partners through Footer, use the second background for the active theme. Foreground and accents keep their theme roles across both backgrounds. The logo uses Light in the red theme, while other accents use Ink.
- Use src/styles/typography.css for type roles. Preview proposed styles at /design-system in Astro dev only. Keep preview content out of production builds.
- Original is the approved lighter weight set. Bolder restores the earlier weights for comparison in the guide only. Use Fluid for both type and spacing. Reserve .type-display for the current Hero headline. Use the general heading scale for other sections.
- Use Tubik and Motto as the main references for responsive composition. Assess the visual result while resizing, including intermediate widths.
- For text-heavy sections keep Body M at 16–18px, limit reading width and adapt columns to the content. See docs/design-system.md for preview tests and decisions still open.
