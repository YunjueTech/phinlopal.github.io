/** Crop a contact-sheet tile to fill a destination without stretching it. */
export function contextPhotoCrop(imageWidth: number, imageHeight: number, tile: number, width: number, height: number) {
  const tileWidth = imageWidth / 4, tileHeight = imageHeight / 2;
  const ratio = width / height;
  const sourceWidth = Math.min(tileWidth, tileHeight * ratio);
  const sourceHeight = sourceWidth / ratio;
  return {
    x: tile % 4 * tileWidth + (tileWidth - sourceWidth) / 2,
    y: Math.floor(tile / 4) * tileHeight + (tileHeight - sourceHeight) / 2,
    width: sourceWidth,
    height: sourceHeight,
  };
}