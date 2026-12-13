import type { APIRoute } from 'astro';
import rss from '@astrojs/rss';
import { getPublishedPosts } from '../content-lists';
import { site } from '../site';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  return rss({
    title: site.name + ' · Blog',
    description: 'Writing by ' + site.name,
    site: site.url,
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: '/blog/' + id + '/',
      categories: [data.category],
    })),
  });
};
