# Volum design system

Open /design-system in Astro dev to review the live typography, edit samples, toggle the grid and switch themes. Edits to the samples are temporary. The route is registered only during development.

Header and Hero share a minimum height of 100svh. Header stays visible near the top, hides while scrolling down and returns when scrolling up. Keyboard focus reveals the controls. Reduced motion skips the slide. About, Why Volum and Practices follow the first viewport, then Footer. All sections inherit the same global background.

## Theme roles

| data-theme | bg | fg and line | action | logo |
| --- | --- | --- | --- | --- |
| 1 default | Ink | Light | Red | Red |
| 2 | Red | Light | Ink | Light |
| 3 | Light | Ink | Red | Red |

Ink #0F0F0E, Light #E1E1D5, Red #F92524. Use --color-bg, --color-fg, --color-line and --color-action. Theme persists under volum-theme. Icons use currentColor.

## Pliant and layout

Open /design-system#compare. Original uses the approved lighter Pliant weights. Bolder restores the earlier weights for comparison and leaves the headings unchanged. Scale and Spacing both default to Fluid. Scale and Weight affect the specimens and preview. Spacing affects only the preview. Choose a Block and drag Width to inspect wrapping between the presets.

| Role | Weight | Size in px | Scaling |
| --- | --- | --- | --- |
| Heading XL / L / M / S | 650 / 570 / 550 / 550 | 34–80 / 30–60 / 24–40 / 20–28 | Fluid, 390–1440 |
| Body L / M / S | 350 / 360 / 380 | 20–24 / 16–18 / 14–16 | Fluid, 390–1190 |
| Quote / Statement | 350 / 420 | 22–36 / 32–84 | Fluid, 390–1440 |
| Eyebrow / Navigation / Button | 420 / 420 / 450 | 16 to 18 | Step at 768 |
| Caption / Label / Micro | 380 / 420 / 450 | 13 to 14 / 14 to 16 / 12 to 13 | Step at 768 |

Reserve Display for the current Hero phrase. Its uppercase lines use weight 700, width 125%, leading 0.92 and tracking -0.025em. Its size depends on the longest word and line. Recheck when editing the headline. Other sections use the shared heading scale. Heading L uses 108% Width and a weight of 570.

## Spacing

Page margins scale with viewport width between 12px and 40px. The other spacing tokens interpolate between the listed widths and hold at their outer limits. Values are in px and rounded for display.

| Token | 390 | 768 | 1440 | 1920 |
| --- | ---: | ---: | ---: | ---: |
| --spacing-page | 12 | 16 | 30 | 40 |
| --spacing-gutter | 12 | 16 | 24 | 32 |
| --spacing-section | 80 | 112 | 160 | 208 |
| --spacing-content | 32 | 40 | 64 | 80 |
| --spacing-small | 12 | 16 | 20 | 24 |

ContentSection uses a shared title column from 64rem and stacks the heading and content below it. Its optional feature spans the section. Section spacing provides separation across the shared page background. Thin rules group content inside sections. Editorial labels use uppercase and reduced emphasis on Ink and Light. Red keeps the theme foreground at full strength. Hero has its own limits of 40–64px for vertical padding and 32–40px for the content gap. CTA gap 16px. Standard and compact heights change from 48/36px to 56/40px at 768px. The logo aligns with the top and page margins. The header has a short bottom inset. About, Why Volum and Practices appear inline from 48rem. Below 48rem, Menu opens the same links and the contact action.

## Typography and layout review

Use src/styles/typography.css for shared Pliant styles. Review line breaks, text width and spacing together during continuous resizing. Use [Tubik](https://tubikstudio.com/) and [Motto](https://wearemotto.com/) as primary references for responsive composition. Choose semantic heading levels according to content hierarchy.

The guide previews 4 columns below 768px, 8 from 768px and 12 from 1024px with fluid gutters. Each block can switch columns at its own threshold.

[Tubik Services](https://tubikstudio.com/services) and [Motto About](https://wearemotto.com/about) show how grouped content changes as the window narrows. At a 768px viewport, sampled paragraphs measured about 9.6px and 10.8px respectively. Volum keeps primary reading text at 16–18px and changes the column count to accommodate it.

### Content tests in Compare

Hero + About, Why Volum and Practices reuse the home page components and display all copy for those sections. The other options are partial experiments. Keep the copy and sequence intact when testing alternative layouts.

| Block | Content and behavior to review |
| --- | --- |
| Hero + About | Preserve the fitted Hero. The About lead fills the reading column. The mission spans the page margins and uses an indented first line. Connecting phrases use 56% of the foreground color over the background on Ink and Light. On Red, the mission uses Ink with a 68% Ink mix for those phrases. |
| Why Volum | Four open rows pair each reason with its explanation. Small brand asterisks mark the labels and thin rules separate the rows. A row splits when its container has at least 37rem. |
| Practices | Three entries use large numbers on the left rail and square markers in the service lists. On desktop the numbers stay in view until their entries scroll past. Mobile and reduced-motion use static numbers. M&A uses two named phases with separate rules. Transformation uses one list that flows into two columns at 37rem of available width. |
| How we work | Keep three models together across three columns from 66rem (1056px). Stack them below this width to avoid a single trailing item. |
| Testimonials | Seven quotes range from 36 to 135 words. Compare the shortest in Quote at up to 44ch with the longest in Body L at up to 54ch. Keep natural heights and check the attributions. |
| Membership | Five benefits and four terms can sit side by side when each has 20rem. Allow each item to wrap independently. |

Until #network and #contact exist, Explore the Network is disabled and Discuss your project copies the contact email. Wire both actions to the matching sections when they are added.

### Remaining sections

| Block | Next check with complete content |
| --- | --- |
| Partners | Check the four profiles with real names, roles, expertise tags and photos. Review the application form separately. |
| Selected experience | Check the four cases with real context, role and result copy. Let company names wrap. |
| Volum Network | Use the About reading width for the introduction. Check both audience descriptions together and stacked. |
| Events | If retained, test the four entries as short text groups. The footer link option remains open. |
| Tagline | Test Statement with natural line breaks. Keep the fitted Display exclusive to Hero. |
| Contact | Test the five fields in one column first. Check labels, validation messages, keyboard focus and actions at narrow widths. |
| Header and Footer | Check the future navigation and longest links against the available space in all themes. |

## Motion and review

Theme 400ms, arrow swap and switch rotation 500ms, email sweep 600ms, copied state 1600ms. Verify all themes, keyboard focus, clipboard, and wrapping at 320, 499, 500, 768 and 1440px. Check contrast before extending CTA colors to body text.
