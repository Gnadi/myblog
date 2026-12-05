import rss from '@astrojs/rss';
import { getAllStories } from '../utils/storyblok';
import { SITE_TITLE, SITE_DESCRIPTION } from '../consts';

export async function GET(context: any) {
  const stories = await getAllStories({
    version: 'published',
    starts_with: 'blog/',
  });

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    customData: '<language>de</language>',
    items: stories.map((story: any) => ({
      title: story.content.title,
      pubDate: new Date(story.published_at),
      description: story.content.description ?? '',
      link: `/blog/${story.slug}/`,
    })),
  });
}
