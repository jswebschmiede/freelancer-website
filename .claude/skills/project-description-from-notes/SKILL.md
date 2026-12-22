---
name: project-description-from-notes
description: Erzeugt aus Stichpunkten eine vollständige MDX-Projektbeschreibung inkl. Frontmatter. Nutzen, wenn der User eine MD-Datei mit Projektnotizen teilt und eine Referenzbeschreibung für sein Portfolio-Projekt sucht.
---

# Projekt-Referenzbeschreibung aus Stichpunkten

## Workflow

1. MD-Datei lesen und Stichpunkte extrahieren
2. Aus Stichpunkten ableiten: Projektname, Technologien, Funktionen, Auftraggeber (client), Kontext
3. Vollständiges MDX schreiben (Frontmatter + Body)
4. Keine Build- oder Dev-Befehle ausführen

## MDX-Schema

Frontmatter-Felder (aus `src/content.config.ts`):

| Feld        | Typ                 | Pflicht |
| ----------- | ------------------- | ------- |
| title       | string              | ja      |
| client      | string              | ja      |
| description | string              | ja      |
| website     | string              | ja      |
| tags        | string[]            | ja      |
| image       | path                | ja      |
| thumbnail   | path                | ja      |
| image_alt   | string              | ja      |
| isFeatured  | boolean             | ja      |
| slug        | string              | ja      |
| date        | string (YYYY-MM-DD) | ja      |

**description:** Kurzbeschreibung des Projekts (Ziel, Art der Webseite, Kernfunktionen). Enthält _nicht_ den Auftraggeber – der steht im Feld `client`.

Body-Struktur: `## Merkmale der Webseite` (bei Joomla-Themes: `## Merkmale des Themes`). Für jede zentrale Funktion eine `###`-Unterüberschrift.

## Anti-AI-Slop-Regeln

| Vermeiden                                                 | Stattdessen                                                                |
| --------------------------------------------------------- | -------------------------------------------------------------------------- |
| Auftraggeber/client in description                        | description = Kurzbeschreibung des Projekts, client separat im Frontmatter |
| "Im Rahmen dieses Projekts wurde..."                      | Variabel: "Ich habe...", "Die Webseite...", direkter Einstieg              |
| "ästhetisch ansprechende Online-Präsenz"                  | Konkrete Beschreibung des Ziels/der Funktion                               |
| "in bestem Licht zeigen"                                  | Was genau? (Infos finden, Buchung, Anzeige)                                |
| "Kunden können schnell und einfach..." (in jedem Projekt) | Pro Projekt eigene, spezifische Nutzernutzen                               |
| "maßgeschneidert", "nahtlos", "innovativ"                 | Konkrete technische/sachliche Formulierung                                 |
| Lange Einleitungssätze                                    | Kurze Sätze, klare Hauptaussagen                                           |

Stil-Vorgaben:

- Gemisch aus kurzen und mittellangen Sätzen
- Konkrete Begriffe aus den Stichpunkten verwenden
- Keine Marketing-Floskeln
- "Ich habe..." wo es zur Rolle passt
- Keine identischen Sätze über mehrere Projekte hinweg

## Output-Struktur Body

```markdown
## Merkmale der Webseite

[1–2 Absätze: Kontext, Auftraggeber, Ziel – projektspezifisch]

### [Feature 1 aus Stichpunkten]

[Konkrete Beschreibung]

### [Feature 2]

...
```

## Image-Pfade

- `image`: `./images/[projekt-slug]-full.png`
- `thumbnail`: `./images/[projekt-slug].png`

Bilder müssen separat angelegt werden. Bei fehlenden Pfaden Platzhalter angeben und im Output darauf hinweisen.

## Weitere Beispiele

Siehe [examples.md](examples.md) für vollständige Input-/Output-Paare.
