import { Box, Button, SimpleGrid, Text } from '@chakra-ui/react';
import useGames from '@/Hooks/useGames';
import GameCard from './GameCard';
import GameCardSkeleton from './GameCardSkeleton';
import GameCardContainer from './GameCardContainer';

interface Props {
  genreId: number | null;
  platformId: number | null;
}

const GameGrid = ({ genreId, platformId }: Props) => {
  const { data, error, loading, retry } = useGames(genreId, platformId);

  if (error) {
    return (
      <Box role="alert">
        <Text mb={2}>{error}</Text>
        <Button onClick={retry}>Retry games</Button>
      </Box>
    );
  }
  if (!loading && data.length === 0) {
    return <Text role="status">No games match the selected filters.</Text>;
  }

  return (
    <SimpleGrid columns={{ base: 1, sm: 2, xl: 3 }} gap={4} aria-busy={loading}>
      {loading
        ? [1, 2, 3, 4, 5, 6].map(index => (
            <GameCardContainer key={index}><GameCardSkeleton /></GameCardContainer>
          ))
        : data.map(game => (
            <GameCardContainer key={game.id}><GameCard game={game} /></GameCardContainer>
          ))}
    </SimpleGrid>
  );
};

export default GameGrid;
