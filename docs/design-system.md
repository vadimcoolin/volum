# Volum design system

The current reference is the original splash. Keep the viewport minimum on the page wrapper. Header and Footer sit outside Hero so more sections can follow.

## Theme roles

| data-theme | bg | fg and line | action | logo |
| --- | --- | --- | --- | --- |
| 1 default | Ink | Light | Red | Red |
| 2 | Red | Light | Ink | Light |
| 3 | Light | Ink | Red | Red |

Ink #0F0F0E, Light #E1E1D5, Red #F92524. Use --color-bg, --color-fg, --color-line and --color-action. Theme persists under volum-theme. Icons use currentColor.

## Pliant and layout

| Role | <500px | 500–767px | 768px+ |
| --- | --- | --- | --- |
| Header and CTA, 500 | 16 | 16 | 18 |
| Intro, 400, leading 1.2 | 20 | 28 | 36 |
| Footer | 14 | 14 | 16 |
| Copy, 500 | 12 | 12 | 13 |
| CTA height | 48 | 48 | 56 |
| Hero gap | 32 | 32 | 40 |

Page inset 24px. Hero vertical padding 64px. CTA gap 16px. Header wraps below 500px. Display uses uppercase, 700, width 125%, leading 0.92 and tight tracking. Its fluid size depends on the longest word and line. Recheck when editing the headline.

## Motion and review

Theme 400ms, arrow swap and switch rotation 500ms, email sweep 600ms, copied state 1600ms. Verify all themes, keyboard focus, clipboard, and wrapping at 320, 499, 500, 768 and 1440px. Check contrast before extending CTA colors to body text.
