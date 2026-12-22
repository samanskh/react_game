import useData from './useData';

const useGames = (genreId: number | null, platformId: number | null) => {
  const params = new URLSearchParams();
  if (genreId !== null) params.set('genres', String(genreId));
  if (platformId !== null) params.set('parent_platforms', String(platformId));
  return useData('/games', params.toString());
};

export default useGames;
