import { Box, Grid, GridItem, Heading, Link, Text } from '@chakra-ui/react';
import { useState } from 'react';
import { isLiveCatalog } from '@/services/api-client';
import GameGrid from './components/GameGrid';
import GenreList from './components/GenreList';
import NavBar from './components/NavBar';
import PlatformSelector from './components/PlatformSelector';

function App() {
  const [genreId, setGenreId] = useState<number | null>(null);
  const [platformId, setPlatformId] = useState<number | null>(null);

  return (
    <Grid
      maxW="1440px"
      mx="auto"
      px={{ base: 4, lg: 8 }}
      gap={5}
      templateAreas={{ base: '"nav" "filters" "main"', lg: '"nav nav" "filters main"' }}
      templateColumns={{ base: 'minmax(0, 1fr)', lg: '200px minmax(0, 1fr)' }}
    >
      <GridItem area="nav">
        <NavBar />
      </GridItem>
      <GridItem area="filters" as="aside" aria-label="Genre filter">
        <GenreList selectedId={genreId} onSelect={setGenreId} />
      </GridItem>
      <GridItem area="main" as="main" minW={0} pb={8}>
        <Heading as="h1" size="xl" mb={1}>Browse games</Heading>
        <Text mb={4} color="fg.muted">
          {isLiveCatalog
            ? <>Game data and images from <Link href="https://rawg.io/" colorPalette="teal" variant="underline">RAWG</Link>.</>
            : 'Demo catalog · fictional games and scores'}
        </Text>
        <Box mb={4} maxW="240px">
          <PlatformSelector selectedId={platformId} onSelect={setPlatformId} />
        </Box>
        <GameGrid genreId={genreId} platformId={platformId} />
      </GridItem>
    </Grid>
  );
}

export default App;
