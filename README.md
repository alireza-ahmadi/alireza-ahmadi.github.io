# Alireza Ahmadi

Extremely simple website using Astro.

## Recipe photos

Convert photos from the originals and keep the WebP copies beside the recipe.

```nu
npm run recipe-photo -- 'path/to/original.jpg' src/content/recipe/dish-slug/cover.webp
```

The converter corrects orientation, strips metadata and limits the long edge to
1600 pixels. The first entry in the recipe’s `photos` list is the cover.

## Open Graph images

After `npm ci`, enable the local hook once per clone with
`git config --local core.hooksPath .githooks`.

The hook stages note cards as PNGs in `public/opengraph/`. For non-draft recipes
it renders the dish name over the blurred cover in `public/opengraph/recipes/`
as a 1200 × 630 WebP. It reads staged files, including cover-only changes.

Run `npm run og` to regenerate cards from the working tree without staging them.
Astro serves the committed files as-is.
