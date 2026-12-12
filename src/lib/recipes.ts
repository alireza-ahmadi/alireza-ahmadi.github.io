import { getCollection } from 'astro:content';

export async function getRecipes() {
  const recipes = await getCollection('recipe', ({ data }) =>
    import.meta.env.DEV || !data.isDraft
  );
  return recipes.sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime());
}
