import { Box, Button, Image, HStack, List, NativeSelect, Spinner, Text } from '@chakra-ui/react';
import useGenres from '@/Hooks/useGenres';
import getCroppedImageUrl from '@/services/image-url';

interface Props {
  selectedId: number | null;
  onSelect: (id: number | null) => void;
}

const GenreList = ({ selectedId, onSelect }: Props) => {
  const { data, error, loading, retry } = useGenres();

  if (loading) return <Spinner aria-label="Loading genres" />;
  if (error) {
    return (
      <Box>
        <Text>Could not load genres.</Text>
        <Button size="sm" onClick={retry}>Retry genres</Button>
      </Box>
    );
  }

  return (
    <>
      <Box display={{ base: 'block', lg: 'none' }}>
        <NativeSelect.Root>
          <NativeSelect.Field
            aria-label="Genre"
            value={selectedId ?? ''}
            onChange={event => onSelect(event.target.value ? Number(event.target.value) : null)}
          >
            <option value="">All genres</option>
            {data.map(genre => <option key={genre.id} value={genre.id}>{genre.name}</option>)}
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>
      </Box>

      <List.Root display={{ base: 'none', lg: 'block' }} listStyleType="none">
        <List.Item>
          <Button
            variant="ghost"
            justifyContent="start"
            fontWeight={selectedId === null ? 'bold' : 'normal'}
            aria-pressed={selectedId === null}
            onClick={() => onSelect(null)}
          >
            All genres
          </Button>
        </List.Item>
        {data.map(genre => {
          const image = getCroppedImageUrl(genre.image_background);
          return (
            <List.Item key={genre.id}>
              <Button
                variant="ghost"
                justifyContent="start"
                fontWeight={genre.id === selectedId ? 'bold' : 'normal'}
                aria-pressed={genre.id === selectedId}
                onClick={() => onSelect(genre.id)}
              >
                <HStack>
                  {image && <Image boxSize="24px" borderRadius="sm" src={image} alt="" />}
                  {genre.name}
                </HStack>
              </Button>
            </List.Item>
          );
        })}
      </List.Root>
    </>
  );
};

export default GenreList;
