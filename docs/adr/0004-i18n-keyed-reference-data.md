# 4. Predefined reference data keyed; translations live in i18n files

Date: 2025-12-25

## Status

Accepted

## Context

The app is bilingual (English/Portuguese). Predefined lists — symptoms, meal types, medication classes, the Food catalog, condition names — must render in the user's language. We had to decide whether translations live in the database or in the i18n resource files.

## Decision

Predefined reference data is stored by **stable key** (e.g. `food.onion`, `symptom.bloating`), and the human-readable label for each key lives in the **i18n files** (`en`, `pt`), not in database columns. Patient free-text (a typed food name, a note) is stored verbatim and never translated.

## Consequences

- One database row serves both languages; switching language re-renders labels instantly with no data change.
- Adding a language means adding an i18n file, not a schema migration.
- Editing a label requires a code change and deploy, not a data edit. Accepted: this content is small and stable.
- Reference data seeds must stay in sync with i18n keys; a missing translation is a visible gap, so a check/test should guard that every key has `en` and `pt` labels.
- Export/report must resolve keys to labels at render time in the chosen language.
