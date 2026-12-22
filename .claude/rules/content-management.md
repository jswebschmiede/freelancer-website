---
paths:
  - 'src/content/**/*.mdx'
  - 'src/content.config.ts'
---

# Portfolio Content

To write a project description from notes, use the `project-description-from-notes` skill.

- One MDX file per project in `src/content/projects/`. The schema is in `src/content.config.ts`.
- Set all fields that existing projects set, including `website`, `thumbnail`, and `slug`, which the schema does not enforce.
- `slug` determines the URL: `/projekte/<slug>`.
- `date` (`YYYY-MM-DD`) determines the order on the homepage, newest first.
- Each entry in `tags` is rendered as the icon `public/<tag>.svg`. Add the SVG when introducing a new tag.
- Images go in `src/content/projects/images/`: `<name>.png` for `thumbnail`, `<name>-full.png` for `image`.
- The body starts with `## Merkmale der Webseite` (`## Merkmale des Themes` for Joomla themes), followed by one `###` heading per feature.
