import { getCollection } from 'astro:content';

export async function getWork() {
  const [projects, academic] = await Promise.all([
    getCollection('projects'),
    getCollection('academic'),
  ]);
  return {
    projects: projects.sort((a, b) => a.data.order - b.data.order),
    academic: academic.sort((a, b) => a.data.order - b.data.order),
  };
}

export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const publicationDate = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'long',
  timeZone: 'UTC',
});
