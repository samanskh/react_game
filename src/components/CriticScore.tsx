import { Badge } from '@chakra-ui/react';

const CriticScore = ({ score }: { score: number | null }) => {
  const color = score == null ? 'gray' : score > 75 ? 'green' : score > 50 ? 'yellow' : 'red';
  return (
    <Badge colorPalette={color} fontSize="sm" aria-label={score == null ? 'Unrated' : 'Score ' + score}>
      {score ?? 'Unrated'}
    </Badge>
  );
};

export default CriticScore;
