import type { Metadata } from 'next';
import SearchPage from '@/components/search/SearchPage';

export const metadata: Metadata = {
  title: 'Search | Shyam Kishor Sah',
  description: 'Search projects, blogs, skills, and research from Shyam Kishor Sah portfolio.',
};

export default function Search() {
  return <SearchPage />;
}
