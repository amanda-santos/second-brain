# 6. Purple as the brand/primary color

Date: 2025-12-25

## Status

Accepted

## Context

The app serves people living with chronic gut conditions, often distressing. The palette must feel calm, trustworthy, and caring, without infantilizing and without the cold clinical look of a medical record. We weighed blue, green, and purple.

- **Blue** is the default "health/trust" color — calm and safe, but the cliché of nearly every medical app, saying nothing specific about IBD/gut health and risking a generic clinical feel.
- **Green** (the scaffolding default) suggests digestive/natural and pairs with the food/FODMAP theme, but leans "wellness/diet," possibly too light for serious chronic illness.
- **Purple** carries real meaning for this audience: it is the awareness color of IBD (the worldwide "Purple May" campaign for Crohn's and ulcerative colitis). It is as calm and sober as blue, but distinctive.

## Decision

Use a **sober, desaturated purple/violet** as the primary brand color, for its recognized link to IBD awareness (Purple May) and its calm, distinctive tone. Neutral is `mauve`, a muted purplish gray. Blue is a supporting/informational accent. Illustrations are soft flat/line style — prominent on the landing page and empty states, restrained inside the diary. Light and dark mode from the start.

The primary color is a custom palette, `brand`, defined in the `base` layer (`main.css`), because the stock Tailwind `violet` and `purple` are too saturated.

## Consequences

- Replaces the scaffolding default `primary: green`, `neutral: zinc`.
- Purple must stay desaturated and sober (not lavender/childish, not neon) to preserve seriousness; this constrains illustration palettes too.
- Contrast must be verified in both light and dark themes for accessibility (the app targets `@nuxt/a11y`).
