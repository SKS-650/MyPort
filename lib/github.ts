import type { GitHubRepo, GitHubStats } from '@/types';

const GITHUB_USERNAME = 'shyamkishorsah';
const BASE = 'https://api.github.com';

const headers: HeadersInit = {
  Accept: 'application/vnd.github.v3+json',
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

export async function getGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `${BASE}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30&type=owner`,
      { headers, next: { revalidate: 3600 } }
    );
    if (!res.ok) return getMockRepos();
    const data: GitHubRepo[] = await res.json();
    return data.filter((r) => !r.fork);
  } catch {
    return getMockRepos();
  }
}

export async function getGitHubUser() {
  try {
    const res = await fetch(`${BASE}/users/${GITHUB_USERNAME}`, {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return getMockUser();
    return res.json();
  } catch {
    return getMockUser();
  }
}

export async function getGitHubStats(): Promise<GitHubStats> {
  try {
    const [repos, user] = await Promise.all([getGitHubRepos(), getGitHubUser()]);
    const languages: Record<string, number> = {};
    repos.forEach((r) => {
      if (r.language) languages[r.language] = (languages[r.language] || 0) + 1;
    });
    return {
      totalStars: repos.reduce((s, r) => s + r.stargazers_count, 0),
      totalForks: repos.reduce((s, r) => s + r.forks_count, 0),
      totalRepos: repos.length,
      followers: user.followers ?? 0,
      following: user.following ?? 0,
      languages,
    };
  } catch {
    return getMockStats();
  }
}

// ─── Mock data fallbacks ──────────────────────────────────────────────────────
function getMockRepos(): GitHubRepo[] {
  return [
    {
      id: 1, name: 'healthcare-ai', full_name: `${GITHUB_USERNAME}/healthcare-ai`,
      description: 'AI-powered medical image diagnosis with TensorFlow',
      html_url: `https://github.com/${GITHUB_USERNAME}/healthcare-ai`,
      homepage: null, stargazers_count: 24, forks_count: 8,
      language: 'Python', topics: ['deep-learning', 'tensorflow', 'medical-ai'],
      updated_at: '2024-03-15T00:00:00Z', fork: false,
    },
    {
      id: 2, name: 'smart-traffic', full_name: `${GITHUB_USERNAME}/smart-traffic`,
      description: 'IoT-based intelligent traffic management with computer vision',
      html_url: `https://github.com/${GITHUB_USERNAME}/smart-traffic`,
      homepage: null, stargazers_count: 18, forks_count: 5,
      language: 'Python', topics: ['iot', 'opencv', 'raspberry-pi', 'mqtt'],
      updated_at: '2024-01-20T00:00:00Z', fork: false,
    },
    {
      id: 3, name: 'skin-disease-detection', full_name: `${GITHUB_USERNAME}/skin-disease-detection`,
      description: 'ResNet-50 transfer learning for dermatology classification',
      html_url: `https://github.com/${GITHUB_USERNAME}/skin-disease-detection`,
      homepage: null, stargazers_count: 31, forks_count: 12,
      language: 'Jupyter Notebook', topics: ['pytorch', 'transfer-learning', 'healthcare'],
      updated_at: '2023-11-10T00:00:00Z', fork: false,
    },
    {
      id: 4, name: 'iot-home-automation', full_name: `${GITHUB_USERNAME}/iot-home-automation`,
      description: 'ESP32 + MQTT smart home control system',
      html_url: `https://github.com/${GITHUB_USERNAME}/iot-home-automation`,
      homepage: null, stargazers_count: 15, forks_count: 4,
      language: 'C++', topics: ['esp32', 'arduino', 'iot', 'mqtt'],
      updated_at: '2023-08-25T00:00:00Z', fork: false,
    },
    {
      id: 5, name: 'portfolio-website', full_name: `${GITHUB_USERNAME}/portfolio-website`,
      description: 'Personal portfolio built with Next.js 16, TypeScript, Tailwind',
      html_url: `https://github.com/${GITHUB_USERNAME}/portfolio-website`,
      homepage: 'https://shyamkishorsah.dev', stargazers_count: 9, forks_count: 2,
      language: 'TypeScript', topics: ['nextjs', 'typescript', 'tailwind', 'portfolio'],
      updated_at: '2024-06-01T00:00:00Z', fork: false,
    },
    {
      id: 6, name: 'ml-algorithms', full_name: `${GITHUB_USERNAME}/ml-algorithms`,
      description: 'Implementations of ML algorithms from scratch in Python',
      html_url: `https://github.com/${GITHUB_USERNAME}/ml-algorithms`,
      homepage: null, stargazers_count: 42, forks_count: 17,
      language: 'Python', topics: ['machine-learning', 'numpy', 'algorithms'],
      updated_at: '2023-06-10T00:00:00Z', fork: false,
    },
  ];
}

function getMockUser() {
  return { followers: 156, following: 89 };
}

function getMockStats(): GitHubStats {
  return {
    totalStars: 139, totalForks: 48, totalRepos: 23,
    followers: 156, following: 89,
    languages: { Python: 12, TypeScript: 4, 'Jupyter Notebook': 4, 'C++': 2, JavaScript: 1 },
  };
}
