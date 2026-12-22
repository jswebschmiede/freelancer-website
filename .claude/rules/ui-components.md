---
paths:
  - 'src/components/**/*.astro'
  - 'src/layouts/*.astro'
  - 'src/pages/**/*.astro'
---

# UI Components

## Reuse before creating

In `src/components/Ui/`:

- `Section`: page section with standard spacing
- `EyebrowHeading`: icon and label above a section heading
- `Button`: link button, variants `primary` (default), `outline`, `neutral`
- `Card`: card with optional image and link
- `MagicCard`: card with optional icon and a glow that follows the mouse
- `ContactItem`: contact detail; obfuscates email addresses with `isMail`

## Props

- Declare an `interface Props` in new components.
- Accept `className` and merge it with `twMerge(defaults, className)`, so callers can override the default classes.

## Icons

Use `Icon` from `astro-icon/components` with the installed sets `mdi:` and `simple-icons:`.

## Animation

Scroll reveal: add `reveal-fx` plus an effect class, usually `reveal-fx--translate-up`. Available effects are in `src/styles/components/reveal-effects.css`.

## Tracking

Clicks on elements with `data-track-event` are sent to Swetrix. `Button` and linked `Card`s set it through the `trackEvent` prop. Pass a specific name in the form `ANFRAGE_STELLEN_CLICKED` rather than relying on the default.
