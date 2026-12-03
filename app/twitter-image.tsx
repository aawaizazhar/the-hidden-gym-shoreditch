import OpenGraphImage from './opengraph-image';

export const runtime = 'nodejs';
export const alt =
  'The Hidden Gym · Copperfield Mews, 14 Redchurch Street, London E2';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function TwitterImage() {
  return OpenGraphImage();
}
