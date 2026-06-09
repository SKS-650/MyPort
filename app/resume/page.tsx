import type { Metadata } from 'next';
import ResumeViewer from '@/components/resume/ResumeViewer';

export const metadata: Metadata = {
  title: 'Resume | Shyam Kishor Sah',
  description: 'View and download the resume of Shyam Kishor Sah.',
};

export default function Resume() {
  return <ResumeViewer />;
}
