# Volum design system

Open /design-system in Astro dev to review the live typography, edit samples, toggle the grid and switch themes. Edits to the samples are temporary. The route is registered only during development.

Header and Hero share a minimum height of 100svh. Header stays visible near the top, hides while scrolling down and returns when scrolling up. Keyboard focus reveals the controls. Reduced motion skips the slide. About, Why Volum, Practices and How we work follow the first viewport. The background switches at Our partners and continues through the footer.

## Theme roles

| data-theme | Opening background | Background from Partners | Text and lines | Action | Logo |
| --- | --- | --- | --- | --- | --- |
| 1 default | Ink | #1C1C1A | Light | Red | Red |
| 3 | Light | #FCFCFA | Ink | Red | Red |
| 2 | Red | #C1201F | Light | Ink | Light |

The switch cycles through Ink, Light and Red in that order.

The base palette defines Ink #0F0F0E, Light #E1E1D5 and Red #F92524. Use --color-bg and --color-bg-secondary for the two backgrounds. Both surfaces share the same foreground, line and accent roles in a theme. Large muted statements, fine rules and tinted fields reuse the foreground at 60%, 30% and 10% opacity respectively. Primary buttons pair --color-action with --color-fg. The Associate Partner dialog uses Ink at 65% for its backdrop. Theme follows the tab session by default. Cookies offers a setting to remember it between visits. Icons use currentColor.

## Pliant and layout

Open /design-system#compare. Original uses the current Pliant weights. Bolder increases the weights of reading text and UI labels for comparison. Scale and Spacing both default to Fluid. Scale and Weight affect the specimens and preview. Spacing affects only the preview. Choose a Block and drag Width to inspect wrapping between the presets.

| Role | Weight | Size in px | Scaling |
| --- | --- | --- | --- |
| Display | 700 | Fitted | Holding page formula with a narrow-screen cap |
| Heading XL / L / M / S | 525 / 525 / 560 / 560 | 34–80 / 34–64 / 24–40 / 22–32 | Fluid, 390–1440 |
| Body L / M / S | 375 / 380 / 390 | 22–24 / 16–18 / 14–16 | Fluid |
| Hero description | 375 | 20–24 | Fluid, 390–1190 |
| Tagline | 570 | 48 minimum | Fluid, 7.2vw |
| Mission | 525 | 36 minimum | Fluid across the full content width, including ultrawide screens |
| Practice number | 360 | 40–108 | Fluid, thin parentheses at 230 |
| Editorial label / Section index | 435 / 560 | 12–14 | Fluid |
| Quote / Statement | 375 / 525 | 22–36 / 32–84 | Fluid, 390–1440 |
| Eyebrow / Navigation / Button | 435 / 435 / 465 | 16 to 18 | Step at 768 |
| Caption / Label / Micro | 395 / 435 / 465 | 13 to 14 / 14 to 16 / 12 to 13 | Step at 768 |

Reserve Display for the current Hero phrase. Its uppercase lines use weight 700, width 120%, leading 0.92 and tracking -0.025em. The size follows the holding page formula, using the larger of the viewport fit and a word-fit floor limited to 28.8–44px. On narrow screens, the size is capped by the available Hero width to fit the longest word and the inline mark. Recheck when editing the headline. Other sections use the shared heading scale. Heading L and Mission use 108% Width and a weight of 525. The second Hero phrase ends with a right arrow optically centered between the parentheses. The angled head follows the CTA arrow proportions. On mouse hover, the shaft extends while the decorated line keeps its width. Apply 38% opacity to the whole mark so the overlapping strokes render at the same tone.

## Rules and markers

Review /design-system#rules. Use --rule-subtle for the mobile menu (1px, 34%), --rule-regular for the mission, reason rows and phases (1px, 60%) and --rule-strong for the top of each practice (2px, solid). Keep section boundaries open. All rules follow the theme.

Section labels combine a parenthesized index with a tracked uppercase title. The mission uses a raised, decorative brand asterisk in parentheses attached to “capital”. The four reasons use the same asterisk at cap height. Only the two named deal phases carry (A) and (B). Service lists use solid 0.5em square markers aligned to the first line. Keep existing motion unchanged until all sections are in place.

## Spacing

Page margins use 24px at all viewport widths. The other spacing tokens interpolate between the listed widths and hold at their outer limits. Values are in px and rounded for display.

| Token | 390 | 768 | 1440 | 1920 |
| --- | ---: | ---: | ---: | ---: |
| --spacing-page | 24 | 24 | 24 | 24 |
| --spacing-gutter | 12 | 16 | 24 | 32 |
| --spacing-section | 80 | 112 | 160 | 208 |
| --spacing-content | 32 | 40 | 64 | 80 |
| --spacing-small | 12 | 16 | 20 | 24 |

ContentSection uses a shared title column from 64rem and stacks the heading and content below it. Its optional feature spans the section. Section spacing provides separation across the shared page background. Thin rules group content inside sections. Editorial labels use uppercase and reduced emphasis on Ink and Light. Red keeps the theme foreground at full strength. Hero has its own limits of 40–64px for vertical padding and 32–40px for the content gap. Hero CTA gap is 16px. Standard CTA height is 48px, increasing to 56px at 768px. The Small Footer copy button is 24px, increasing to 26px at 768px, with room for both copy labels. The Header contact action uses a 36px height, increasing to 40px at 768px. The theme switch aligns to the 24px page margin with a gap of 8px to the adjacent control below 500px and 16px from 500px. The logo aligns with the top and page margins. The Header has a short bottom inset. Navigation links appear inline from 51rem. Below 48rem, Menu opens the same links and the contact action.

## Typography and layout review

Use src/styles/typography.css for shared Pliant styles. Review line breaks, text width and spacing together during continuous resizing. Use [Tubik](https://tubikstudio.com/) and [Motto](https://wearemotto.com/) as primary references for responsive composition. Choose semantic heading levels according to content hierarchy.

The guide previews 4 columns below 768px, 8 from 768px and 12 from 1024px with fluid gutters. Each block can switch columns at its own threshold.

[Tubik Services](https://tubikstudio.com/services) and [Motto About](https://wearemotto.com/about) show how grouped content changes as the window narrows. At a 768px viewport, sampled paragraphs measured about 9.6px and 10.8px respectively. Volum keeps primary reading text at 16–18px and changes the column count to accommodate it.

### Content tests in Compare

Hero + About, Why Volum, Practices and How we work reuse the home page components and display all copy for those sections. The other options are partial experiments. Keep the copy and sequence intact when testing alternative layouts.

| Block | Content and behavior to review |
| --- | --- |
| Hero + About | Preserve the fitted Hero. The About lead fills the reading column and both supporting paragraphs use Body M. Mission has its own type scale, spans the content width and uses an indented first line. The raised asterisk scales independently. The mission reveals the theme foreground word by word from its muted tone as the text passes the middle of the viewport. The effect follows scroll in both directions. |
| Why Volum | Four open rows pair each reason with its explanation. Small brand asterisks mark the labels and thin rules separate the rows. A row splits when its container has at least 37rem. |
| Practices | Three entries use large numbers on the left rail and square markers in the service lists. On desktop the numbers stay in view until their entries scroll past. Mobile and reduced-motion use static numbers. M&A uses two named phases with separate rules. Transformation uses one list that flows into two columns at 37rem of available width. |
| How we work | Three models stack along the content column with pill labels, Heading M and a fine rule above each model. |
| Testimonials | Seven quotes range from 36 to 135 words. Use Body L throughout. The tallest quote reserves the carousel height. Use the arrows or drag with the mouse to move one quote. |
| Membership | The benefits span the section width. The Membership card sits underneath and begins on the content axis on desktop. The date and price sit side by side when the card interior has room. |

Explore the Network remains disabled until its section is ready. Discuss your project links to Contact.

### Remaining sections

| Block | Next check with complete content |
| --- | --- |
| Partners | The preview has ten sample cards. The controls and mouse drag move by one card, and the counter shows the visible range. It starts with the four supplied portraits, followed by the earlier samples. Replace the names, roles and topics before treating the profiles as final. |
| Selected experience | The first case opens by default. The accordion shows one case at a time. Each example has context, Volum’s role and a result, and uses placeholder copy pending confirmed cases. |
| Volum Network | Use the About reading width for the introduction. Check both audience descriptions together and stacked. The oversized statement uses the same scroll highlight as the mission. |
| Events | Three posters use the theme foreground color. The last poster uses the action color by default. On devices with mouse hover, the hovered poster takes the accent and the others use the base style. The accent returns to the last poster when the pointer leaves the cards. Poster titles use Light on Ink and Ink on Light or Red. Grayscale photos use screen on Ink and multiply on Light and Red. |
| Tagline | The tagline runs in a full-width loop with a scroll-driven brand asterisk. Drag with a pointer or use the arrow keys and Space with keyboard focus. Reduced motion displays a single static phrase. Keep the fitted Display exclusive to Hero. |
| Contact | Contact validates the fields before preparing an email draft in production. In Astro dev, the form posts to a local endpoint that checks the fields without sending or storing the enquiry. The submit button reads Sending… while the request is pending and Sent for 3.5 seconds after confirmation. All labels crossfade in the same fixed-width space. The arrow responds to hover separately from the submission state. Use /?contact-test=error#contact to preview a server error. Apply for Volum Network stays disabled until the application flow is ready. |
| Header and Footer | Footer links to the published sections and the two policy pages. Telegram and WhatsApp labels show the service names. |

## Email forms

The contact and associate forms stop before opening a mail draft if a bot fills the hidden website field. They also ignore an identical draft request for two seconds. These checks run in the browser. They do not filter incoming mail or hide the published address. The contact test endpoint exists only in Astro dev.

## Motion and review

Main horizontal dividers reveal from left to right as they move into view. The track uses 10% of the theme foreground and the revealed part uses 60%. Reduced motion keeps the original static rules.

Text links draw an underline from the left and retract it toward the right. Theme 400ms, arrow swap and switch rotation 500ms, email sweep 600ms, copied state 1600ms. Verify all themes, keyboard focus, clipboard, and wrapping at 320, 499, 500, 768 and 1440px. Check contrast before extending CTA colors to body text.
