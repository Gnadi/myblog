import { defineStoryblokBlocks } from '@storyblok/astro';
import BlogPost from './BlogPost.astro';
import BlogPostMarkdown from './BlogPostMarkdown.astro';
import BlogPostList from './BlogPostList.astro';
import Page from './Page.astro';

/**
 * Ordnet die technischen Storyblok-Blocknamen den Astro-Komponenten zu.
 * Ersetzt die frühere `components`-Option der Astro-Integration
 * (@storyblok/astro < 11). Die Factory-Funktion löst den Import-Zyklus
 * Page.astro → registry → Page.astro auf.
 */
export const { StoryblokBlock, StoryblokRichText } = defineStoryblokBlocks(() => ({
  components: {
    blogPost: BlogPost,
    blogPostMarkdown: BlogPostMarkdown,
    blogPostList: BlogPostList,
    page: Page,
  },
}));
