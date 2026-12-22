const getCroppedImageUrl = (url: string | null | undefined) => {
  if (!url) return undefined;
  const rawgMedia = 'https://media.rawg.io/media/';
  if (!url.startsWith(rawgMedia) || url.startsWith(rawgMedia + 'crop/')) return url;
  return rawgMedia + 'crop/600/400/' + url.slice(rawgMedia.length);
};

export default getCroppedImageUrl;
