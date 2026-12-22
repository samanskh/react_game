import { Card, Center, Heading, HStack, Icon, Image } from '@chakra-ui/react';
import { useState } from 'react';
import { LuGamepad2 } from 'react-icons/lu';
import type { Game } from '@/services/catalog';
import getCroppedImageUrl from '@/services/image-url';
import PlatformIconList from './PlatformIconList';
import CriticScore from './CriticScore';

const GameCard = ({ game }: { game: Game }) => {
  const [failedImage, setFailedImage] = useState<string>();
  const image = getCroppedImageUrl(game.background_image);
  const platforms = game.parent_platforms?.map(({ platform }) => platform) ?? [];

  return (
    <Card.Root as="article" h="full" overflow="hidden">
      {image && image !== failedImage ? (
        <Image src={image} alt="" aspectRatio={1.5} w="full" objectFit="cover"
          loading="lazy" onError={() => setFailedImage(image)} />
      ) : (
        <Center aspectRatio={1.5} bg="bg.muted" color="fg.muted" aria-hidden="true">
          <Icon as={LuGamepad2} boxSize={9} />
        </Center>
      )}
      <Card.Body gap={2}>
        <Heading as="h2" size="md">{game.name}</Heading>
        <HStack justifyContent="space-between">
          <PlatformIconList platforms={platforms} />
          <CriticScore score={game.metacritic} />
        </HStack>
      </Card.Body>
    </Card.Root>
  );
};

export default GameCard;
