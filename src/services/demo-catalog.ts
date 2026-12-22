import type { Catalog, Game, Genre, Platform } from './catalog';

const platforms: Platform[] = [
  { id: 1, name: 'PC', slug: 'pc' },
  { id: 2, name: 'PlayStation', slug: 'playstation' },
  { id: 3, name: 'Xbox', slug: 'xbox' },
  { id: 7, name: 'Nintendo', slug: 'nintendo' },
];

const genres: Genre[] = [
  { id: 4, name: 'Action', image_background: null },
  { id: 3, name: 'Adventure', image_background: null },
  { id: 5, name: 'RPG', image_background: null },
  { id: 10, name: 'Strategy', image_background: null },
];

function demoGame(
  id: number, name: string, genreId: number, platformIds: number[], score: number | null,
): Game & { genreId: number } {
  return {
    id,
    name,
    genreId,
    background_image: null,
    metacritic: score,
    parent_platforms: platforms.filter(platform => platformIds.includes(platform.id))
      .map(platform => ({ platform })),
  };
}

const games = [
  demoGame(1, 'Signal Keep', 4, [1, 2], 86),
  demoGame(2, 'The Salt Road', 3, [1, 7], 91),
  demoGame(3, 'Cinder Archive', 5, [1, 2, 3], 82),
  demoGame(4, 'Copper District', 10, [1], 77),
  demoGame(5, 'Orbit Drifter', 4, [1, 3], 69),
  demoGame(6, 'The Glass Orchard', 3, [2, 7], null),
  demoGame(7, 'Threads of Ember', 5, [1, 7], 88),
  demoGame(8, 'Harbor Tactics', 10, [1, 3], 80),
];

export function getDemoCatalog(query: string): { [Key in keyof Catalog]: Catalog[Key][] } {
  const params = new URLSearchParams(query);
  const genreId = params.get('genres');
  const platformId = params.get('parent_platforms');
  return {
    '/genres': genres,
    '/platforms/lists/parents': platforms,
    '/games': games.filter(game =>
      (!genreId || game.genreId === Number(genreId)) &&
      (!platformId || game.parent_platforms?.some(({ platform }) => platform.id === Number(platformId)))
    ),
  };
}
