export interface Platform {
  id: number;
  name: string;
  slug: string;
}

export interface Genre {
  id: number;
  name: string;
  image_background: string | null;
}

export interface Game {
  id: number;
  name: string;
  background_image: string | null;
  parent_platforms: { platform: Platform }[] | null;
  metacritic: number | null;
}

export interface Catalog {
  '/games': Game;
  '/genres': Genre;
  '/platforms/lists/parents': Platform;
}
