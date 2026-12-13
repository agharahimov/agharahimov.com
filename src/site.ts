export const site = {
  name: 'Aghasalim Agharahimov',
  url: 'https://agharahimov.com',
  location: 'Aachen, Germany',
  email: 'agarahimovagasi3@gmail.com',
  github: 'https://github.com/agharahimov',
  linkedin: 'https://www.linkedin.com/in/agharahimov',
  source: 'https://github.com/agharahimov/agharahimov.com',
  cv: '/cv.pdf',
  photography: {
    url: 'https://photo.agharahimov.com',
    published: false,
  },
  // Set to '/images/portrait.webp' after adding the approved photograph.
  portrait: null as string | null,
  introduction: 'I’m a Computer Science graduate and M.Sc. Information Systems student at FH Aachen, Germany. My background is in backend development, and I’m currently working on enterprise systems, software integration, digital transformation and data analytics.',
  description: 'Aghasalim Agharahimov, backend developer and Information Systems master’s student at FH Aachen. Projects, academic work and writing.',
};

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'CV', href: site.cv },
  { label: 'Photography', href: site.photography.published ? site.photography.url : '/photography/', icon: 'camera' },
] as const;

export const categories = ['Technology', 'University', 'Photography', 'Books', 'Philosophy', 'Cooking'] as const;
