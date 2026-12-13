export const site = {
  name: 'Amappiano Vocabulary Builder',
  shortName: 'Amappiano',
  description:
    'A sourced glossary of Amapiano dance steps, styles, production terms, and scene slang.',
  repo: 'https://github.com/manification10/amappiano-vocabulary-builder',
};

export const categories = [
  {
    id: 'dance-step',
    label: 'Dance step',
    blurb: 'Named moves and song-tied routines that spread through clips and tutorials.',
  },
  {
    id: 'style',
    label: 'Style',
    blurb: 'Regional sounds and dance styles that sit around or inside Amapiano.',
  },
  {
    id: 'production',
    label: 'Production',
    blurb: 'The sounds, tools, and studio language that define the genre.',
  },
  {
    id: 'slang',
    label: 'Slang',
    blurb: 'Scene words and nicknames used by the people who make and dance to the music.',
  },
  {
    id: 'culture',
    label: 'Culture',
    blurb: 'Context entries that are often mistaken for Amapiano but are not.',
  },
] as const;

export type Category = (typeof categories)[number]['id'];

export const categoryLabels = Object.fromEntries(
  categories.map((category) => [category.id, category.label]),
) as Record<Category, string>;

const rawBase = import.meta.env.BASE_URL;
export const base = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');

export function path(pathname = '/') {
  const clean = pathname.replace(/^\/+/, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}

export function absoluteUrl(pathname: string) {
  return new URL(path(pathname), import.meta.env.SITE).toString();
}
