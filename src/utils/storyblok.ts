import { createApiClient } from '@storyblok/api-client';

// In dev draft content, in production only published stories.
export const contentVersion: 'draft' | 'published' = import.meta.env.DEV
  ? 'draft'
  : 'published';

/**
 * Content Delivery API client. Seit @storyblok/astro 11 gibt es keine
 * Astro-Integration mit `useStoryblokApi()` mehr; der Client wird direkt mit
 * @storyblok/api-client erzeugt. Der Token wird nur serverseitig (zur
 * Build-Zeit) gelesen und landet nie im Client-Bundle.
 */
export const storyblokApi = createApiClient({
  accessToken: import.meta.env.STORYBLOK_TOKEN ?? '',
  region: 'eu',
  // Ein fehlgeschlagener Abruf soll den Build abbrechen, statt Seiten ohne
  // Inhalt zu erzeugen.
  throwOnError: true,
});

/**
 * Fetches ALL stories matching the given query. The Storyblok CDN API
 * paginates with a default per_page of 25, so a single `cdn/stories` call
 * silently caps the result — this helper pages through until done.
 */
export async function getAllStories(
  query: Record<string, unknown> = {}
): Promise<any[]> {
  const perPage = 100;
  const stories: any[] = [];
  let page = 1;
  while (true) {
    const { data } = await storyblokApi.stories.list({
      query: { ...query, per_page: perPage, page },
    });
    const batch: any[] = (data as any).stories ?? [];
    stories.push(...batch);
    if (batch.length < perPage) break;
    page++;
  }
  return stories;
}

/** All tag names of the space, de-duplicated. */
export async function getTagNames(): Promise<string[]> {
  const { data } = await storyblokApi.tags.list({
    query: { version: contentVersion },
  });
  return [
    ...new Set<string>(((data as any).tags ?? []).map((tag: { name: string }) => tag.name)),
  ];
}
