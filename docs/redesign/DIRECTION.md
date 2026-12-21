# Direction: twelve bars

The YBA mark is twelve bars. The site is built from the same twelve. On every main page they rearrange into a figure that says what the page is about: a chain, a wall, a play button, a temple, an envelope.

## Color

Ink `#09090f`, white, and four greys. Nothing else.

- The page is white. Black bands (`.on-ink`) and one grey band (`.band-grey`) break it up. `.on-ink` flips the role tokens, so components work on both.
- Use role tokens (`--fg`, `--fg-2`, `--rule`, `--rule-2`, `--tile`, `--hover`) in components, not the raw greys.
- States never depend on hue. Right is solid, wrong is dashed and struck through, still to come is grey. Each also has an icon or words.
- Officer photos and lesson art are greyscale. Diagrams inside articles keep their own colors.
- Light only. No `prefers-color-scheme`, no `filter: invert`, no gradients, no glows, no glass.

## Type

- Display: Special Gothic Expanded One, classes `.d1` to `.d4`. Headlines, buttons' larger labels, numerals.
- Text: Special Gothic, 18px base, never below 16px outside fine print and diagrams.
- Mono: system mono, only for hashes.
- Sentence case. No small uppercase labels above headings.

## Shape

Two opposite corners rounded, two square, as on the bars in the mark: `--cut-s`, `--cut`, `--cut-l`. Buttons, images and panels all use it. Lists are ruled rows (`.rows`), not cards.

## Components (`components/yba/`)

- `Bars`: the twelve bars. `figure` picks a shape from `lib/bars.ts`; changing it morphs. Add a figure by placing exactly twelve bars on the 1200 stage.
- `PageHeader`, `SectionHead`, `Close`: page opening, section opening, closing call to action.
- `Button` (solid or line) and `Go` (underlined link with an arrow; the arrow points up and right when it leaves the site).
- `Nav`, `Footer`, `Sheet` (mobile menu), `ReadingLayout` (articles and newsletters).

## Motion

Movement comes from the bars: they assemble, morph on scroll, and burst when the home page mark is pressed. Everything else is a short hover response. All content is visible with no animation running, and reduced motion turns it off.

## Adding a lesson

Put a 1280×720 greyscale image at `public/lessons/<slug>.webp`. The curriculum page, lesson page and home page all use it.
