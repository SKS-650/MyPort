import type { Metadata } from 'next';
import { getGitHubRepos, getGitHubStats } from '@/lib/github';
import GitHubPageClient from '@/components/github/GitHubPageClient';

export const metadata: Metadata = {
  title: 'GitHub | Shyam Kishor Sah',
  description: 'GitHub repositories, contribution stats, and language distribution.',
};

export default async function GitHubPage() {
  const [repos, stats] = await Promise.all([getGitHubRepos(), getGitHubStats()]);
  return <GitHubPageClient repos={repos} stats={stats} />;
}
