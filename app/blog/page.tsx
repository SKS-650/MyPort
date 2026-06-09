import type { Metadata } from 'next';
import BlogListPage from '@/components/blogs/BlogListPage';

export const metadata: Metadata = {
  title: 'Blog | Shyam Kishor Sah',
  description: 'Thoughts on AI, ML, IoT, and software development by Shyam Kishor Sah.',
};

export default function BlogPage() {
  return <BlogListPage />;
}
