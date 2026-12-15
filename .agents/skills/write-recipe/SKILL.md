---
name: write-recipe
description: Turn Alireza’s rough cooking notes, with or without food photos, into a recipe for the /recipes section of alireza.es. Use for new recipes and edits to existing ones.
---

# Write a recipe

Read `src/content.config.ts` and a nearby entry in `src/content/recipe/` if available. Use `src/content/note/favorite-hotdog.md` for voice. Keep it lowercase, direct and personal. Preserve the cook’s choices, doubts and explanations. Skip the backstory unless the cook gave you one.

Create `src/content/recipe/<dish-slug>/index.md`, or edit the matching recipe in place. Use a short descriptive title. For a new entry use today's date unless given one, and set `isDraft: true` for local preview unless asked to mark it ready. Keep an existing entry’s date and draft status unless asked to change them.

- List ingredients in order of use. Keep exact amounts exact and guesses as given, including ranges, “a handful” and “maybe half”. Omit `amount` when unknown. Don't invent quantities, times, temperatures, servings or ingredients to fill gaps.
- Default to a single list. For separate components, use their names as keys under `ingredients`, each with its own list of `item` and optional `amount`. Keep repeated ingredients and their amounts separate across groups.
- Turn the actions into concise, ordered Markdown steps. Preserve useful cues like “until the edges curl”. Check that the steps and ingredient list agree. If something important is ambiguous, flag it separately and ask only what affects the result. A missing measurement alone is fine.
- When given photos, inspect them. Use one entry per dish, with the cover first and other angles after it. Describe what's visible in each alt text. Don't guess ingredients from the photo. Published recipes need a cover photo. Without one, omit `photos` and keep the recipe as a draft.
- Convert each original with `npm run recipe-photo -- 'path/to/original.jpg' src/content/recipe/dish-slug/cover.webp`, choosing a different descriptive filename for each angle. The converter strips EXIF and other embedded metadata. Verify that each WebP is free of metadata before adding it to the recipe. Store only the WebP copies beside the Markdown. Leave originals untouched.
- Skip the intro. The template renders the title, photos, ingredients, method heading and chat buttons. Write only the method in the body.

For example, “fried maybe half an onion in butter until the edges curled, then scrambled two eggs in the same pan” can become

```md
---
title: scrambled eggs with onions
publishDate: 2026-12-12
isDraft: true
ingredients:
  - item: onion
    amount: maybe half
  - item: butter
  - item: eggs
    amount: 2
---

1. fry the onion in butter until the edges curl.
2. scramble the eggs in the same pan.
```

For separate components, the same ingredient can appear twice.

```yaml
ingredients:
  dough:
    - item: sugar
      amount: 2 tbsp
  filling:
    - item: sugar
      amount: a pinch
```

For a photo, add a `photos` list with entries like `{ src: ./eggs.webp, alt: scrambled eggs with browned onion }`. For a non-draft recipe, run `npm run og` and check the dish name over the blurred cover in `public/opengraph/recipes/<dish-slug>.webp`.

Run `npm run build` to check the collection. Drafts appear only in `npm run dev`. Check the draft at `/recipes/<dish-slug>/` there when available and report the path and any open questions.
