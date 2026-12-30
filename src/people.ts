import type { ImageMetadata } from 'astro';
import workedWith from './data/worked-with.json';
import residencies from './data/residencies.json';
import { find, type Work } from './work';

export type Person = {
  id: string; name: string; url?: string; title?: string; logo?: string; dark?: boolean;
  project?: string; more?: string[]; projectLabel?: string; back?: string; backName?: string;
  // What I did for them, one line each, on their page.
  did?: string[];
};
const files = import.meta.glob<{ default: ImageMetadata }>('./assets/logos/*.{svg,png,jpg,webp}', { eager: true });

export function logo(p: Person) {
  if (!p.logo) return;
  const file = files[`./assets/logos/${p.logo}`];
  if (!file) throw new Error(`${p.name}: no file src/assets/logos/${p.logo}`);
  return file.default;
}
export const clients = workedWith as Person[];
export const places = residencies as Person[];
export const worksFor = (p: Person) => [p.project, ...(p.more ?? [])].map(find).filter((w): w is Work => !!w);
// A logo in "Worked with" gets its own page once there is something to put on it.
export const hasPage = (p: Person) => clients.includes(p) && (!!p.did?.length || worksFor(p).length > 0);
export const page = (p: Person) => `/with/${p.id}/`;
// Who a project points back to.
export const peopleFor = (work: string) => [...clients, ...places].filter((p) => p.project === work || p.more?.includes(work));
