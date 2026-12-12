import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const noteCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: "./src/content/note" }),
  schema: z.object({
    title: z.string(),
    publishDate: z.coerce.date(),
    isDraft: z.boolean(),
    shortDesc: z.string().optional(),
  }),
});

const ingredientList = z.array(z.object({
  item: z.string().trim().min(1),
  amount: z.union([z.string(), z.number()]).optional(),
})).min(1);

function isWebP(photo: string | ImageMetadata) {
  return typeof photo === 'string' ? photo.endsWith('.webp') : photo.format === 'webp';
}

const recipeCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recipe' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().trim().min(1),
      publishDate: z.coerce.date(),
      isDraft: z.boolean(),
      photos: z.array(z.object({
        src: image().refine(isWebP, 'convert recipe photos with npm run recipe-photo'),
        alt: z.string().trim().min(1),
      })).default([]),
      ingredients: z.union([
        ingredientList,
        z.record(z.string().trim().min(1), ingredientList)
          .refine((groups) => Object.keys(groups).length > 0, 'add an ingredient group'),
      ]),
    }).refine((recipe) => recipe.isDraft || recipe.photos.length > 0, {
      message: 'add a cover photo before publishing a recipe',
      path: ['photos'],
    }),
});

export const collections = {
  note: noteCollection,
  recipe: recipeCollection,
};
