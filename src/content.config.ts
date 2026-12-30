import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Name used in lists, if it should differ from the title.
      listTitle: z.string().optional(),
      // Newspaper headline. The title is used when this is left out.
      headline: z.string().optional(),
      summary: z.string(),
      // Extra lines under the summary when the story gets a wide column on the front page.
      more: z.string().optional(),
      vertical: z.enum(['production', 'hardware', 'experiments']),
      // Position within the vertical. 1 is first.
      order: z.number(),
      // Shows the project at the top of the homepage. 1 is first.
      pin: z.number().optional(),
      // Id of the project this belongs to, e.g. "devcon".
      partOf: z.string().optional(),
      // Id of a project this was made for. It stays in its own vertical and shows on that page too.
      madeFor: z.string().optional(),
      // Id of the project this sits next to, at the same size, in a `packed` section.
      beside: z.string().optional(),
      // Free text. Nothing is shown when this is left out.
      date: z.string().optional(),
      status: z.string().optional(),
      built: z.array(z.string()).default([]),
      link: z.object({ label: z.string(), href: z.string() }).optional(),
      // Articles by other people.
      press: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
      // My posts on X about this: the words, the day and the post's number.
      posts: z.array(z.object({ text: z.string(), day: z.string(), id: z.string() })).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      coverCaption: z.string().optional(),
      visual: z.enum(['keys', 'route']).optional(),
      gallery: z.array(z.object({ src: image(), alt: z.string(), caption: z.string() })).default([]),
    }),
});

const verticals = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/verticals' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    line: z.string(),
    order: z.number(),
    does: z.array(z.string()).default([]),
    tell: z.array(z.string()).default([]),
    // Columns on a wide screen: three, two, feature (one big story with the rest beside it), half (the same, with equal columns) or packed (two tall columns with two stories stacked between them).
    layout: z.enum(['three', 'two', 'feature', 'half', 'packed']).default('three'),
    // A picture for this section on the front page.
    photo: z.object({ src: image(), alt: z.string(), caption: z.string(), links: z.array(z.object({ label: z.string(), href: z.string() })) }).optional(),
    // Smaller things that belong here but aren't projects.
    also: z.array(z.object({ title: z.string(), text: z.string(), links: z.array(z.object({ label: z.string(), href: z.string() })).default([]) })).default([]),
  }),
});

export const collections = { work, verticals };
