import type { ImageMetadata } from 'astro';
import workedWith from './data/worked-with.json';
import residencies from './data/residencies.json';

export type Person = {
  id: string; name: string; url?: string; title?: string; logo?: string; dark?: boolean;
  project?: string; more?: string[]; projectLabel?: string; back?: string; backName?: string;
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
// Who a project points back to.
export const peopleFor = (work: string) => [...clients, ...places].filter((p) => p.project === work || p.more?.includes(work));
