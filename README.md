# Alireza Ahmadi

Extremely simple website using Astro.

## Open Graph images

After `npm ci`, enable the local hook once per clone with
`git config --local core.hooksPath .githooks`.

When you commit a note, the hook reads its staged title and stages the matching
PNG in `public/opengraph/`. Run `npm run og` to regenerate all note cards from
the working tree without staging them. Astro serves the committed files as-is.
