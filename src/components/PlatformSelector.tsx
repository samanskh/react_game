import { Button, HStack, NativeSelect, Text } from '@chakra-ui/react';
import usePlatforms from '@/Hooks/usePlatforms';

interface Props {
  selectedId: number | null;
  onSelect: (id: number | null) => void;
}

const PlatformSelector = ({ selectedId, onSelect }: Props) => {
  const { data, error, loading, retry } = usePlatforms();
  if (error) {
    return (
      <HStack>
        <Text>Platforms unavailable.</Text>
        <Button size="sm" onClick={retry}>Retry</Button>
      </HStack>
    );
  }

  return (
    <NativeSelect.Root disabled={loading}>
      <NativeSelect.Field
        aria-label="Platform"
        value={selectedId ?? ''}
        onChange={event => onSelect(event.target.value ? Number(event.target.value) : null)}
      >
        <option value="">{loading ? 'Loading platforms…' : 'All platforms'}</option>
        {data.map(platform => <option key={platform.id} value={platform.id}>{platform.name}</option>)}
      </NativeSelect.Field>
      <NativeSelect.Indicator />
    </NativeSelect.Root>
  );
};

export default PlatformSelector;
