---
paths:
  - 'src/scripts/**/*.ts'
  - 'src/components/BasicScripts.astro'
---

# Client-Side Scripts

- Use vanilla TypeScript without a UI framework. One class per feature in `src/scripts/components/`.
- Import new scripts in `src/components/BasicScripts.astro`, which loads on every page. Without that import a script never runs.
- Initialize a feature there only if its element exists on the page:

  ```ts
  const contactForm = document.querySelector('#kontakt-form') as HTMLFormElement | null;
  if (contactForm) {
    new ContactForm(contactForm);
  }
  ```

- Small behavior that belongs to a single component can stay in that component's `<script>`, as in `MagicCard.astro`.
- Shared types go in `src/types.ts`, shared helpers in `src/scripts/utils.ts`.
- Respect `prefers-reduced-motion` in new animations.
