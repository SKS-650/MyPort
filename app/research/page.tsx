import type { Metadata } from 'next';
import ResearchPage from '@/components/research/ResearchPage';

export const metadata: Metadata = {
  title: 'Research | Shyam Kishor Sah',
  description: 'Research interests, ongoing work, publications and future goals of Shyam Kishor Sah.',
};

export default function Research() {
  return <ResearchPage />;
}
