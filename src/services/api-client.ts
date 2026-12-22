import type { Catalog } from './catalog';
import { getDemoCatalog } from './demo-catalog';

export const isLiveCatalog = __RAWG_ENABLED__;

export async function fetchCatalog<Key extends keyof Catalog>(
  endpoint: Key, query: string, signal: AbortSignal,
): Promise<Catalog[Key][]> {
  if (!isLiveCatalog) return getDemoCatalog(query)[endpoint];

  const path = '/api/catalog' + endpoint + (query ? '?' + query : '');
  const response = await fetch(path, { signal });
  if (response.status === 401 || response.status === 403) {
    throw new Error('RAWG rejected the API key. Check your local configuration.');
  }
  if (response.status === 429) {
    throw new Error('RAWG rate limit reached. Try again later.');
  }
  if (!response.ok) throw new Error('Could not load data from RAWG.');

  const payload = await response.json() as { results: Catalog[Key][] };
  return payload.results;
}
