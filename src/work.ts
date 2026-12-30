import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'work'>;
const all = (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
const ids = new Set(all.map((e) => e.id));
for (const e of all) {
  if (e.data.beside && !ids.has(e.data.beside)) throw new Error(`${e.id}: no project called "${e.data.beside}"`);
  if (e.data.madeFor && !ids.has(e.data.madeFor)) throw new Error(`${e.id}: no project called "${e.data.madeFor}"`);
  if (e.data.partOf && !ids.has(e.data.partOf)) throw new Error(`${e.id}: no project called "${e.data.partOf}"`);
}

export const verticals = (await getCollection('verticals')).sort((a, b) => a.data.order - b.data.order);
export const pinned = all.filter((e) => e.data.pin !== undefined).sort((a, b) => a.data.pin! - b.data.pin!);
export const inVertical = (id: string) => all.filter((e) => e.data.vertical === id && !e.data.partOf);
export const partsOf = (id: string) => all.filter((e) => e.data.partOf === id);
export const besides = (id: string) => all.filter((e) => e.data.beside === id);
export const madeFor = (id: string) => all.filter((e) => e.data.madeFor === id);
export const find = (id?: string) => all.find((e) => e.id === id);
export const name = (e: Work) => e.data.listTitle ?? e.data.title;
export const everything = all;
export const headline = (e: Work) => e.data.headline ?? name(e);
