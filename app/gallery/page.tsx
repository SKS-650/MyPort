import type { Metadata } from 'next';
import GalleryPage from '@/components/gallery/GalleryPage';

export const metadata: Metadata = {
  title: 'Gallery | Shyam Kishor Sah',
  description: 'Photo gallery of hackathons, competitions, events, and team activities.',
};

export default function Gallery() {
  return <GalleryPage />;
}
