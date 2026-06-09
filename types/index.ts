// ─── Project ─────────────────────────────────────────────────────────────────
export type ProjectCategory = 'AI/ML' | 'IoT' | 'Web' | 'Cybersecurity' | 'Research';

export interface ProjectDetail {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  screenshots?: string[];
  technologies: string[];
  categories: ProjectCategory[];
  githubUrl?: string;
  liveUrl?: string;
  videoUrl?: string;
  featured: boolean;
  date: string;
  features?: string[];
  challenges?: string[];
  lessons?: string[];
  improvements?: string[];
  architecture?: string;
}

// ─── Blog ────────────────────────────────────────────────────────────────────
export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  category: string;
  readingTime: string;
  published: boolean;
  coverImage?: string;
  author?: string;
}

// ─── Research ────────────────────────────────────────────────────────────────
export interface ResearchItem {
  id: string;
  title: string;
  description: string;
  status: 'ongoing' | 'completed' | 'planned';
  area: string;
  date: string;
  link?: string;
  tags: string[];
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  abstract: string;
  link?: string;
  type: 'paper' | 'thesis' | 'poster';
}

// ─── GitHub ──────────────────────────────────────────────────────────────────
export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  fork: boolean;
}

export interface GitHubStats {
  totalStars: number;
  totalForks: number;
  totalRepos: number;
  followers: number;
  following: number;
  languages: Record<string, number>;
}

// ─── Analytics ───────────────────────────────────────────────────────────────
export interface AnalyticsData {
  visitors: number;
  resumeDownloads: number;
  projectViews: number;
  blogViews: number;
}

// ─── Gallery ─────────────────────────────────────────────────────────────────
export type GalleryCategory = 'hackathon' | 'competition' | 'event' | 'team' | 'certification';

export interface GalleryItem {
  id: string;
  title: string;
  description?: string;
  image: string;
  category: GalleryCategory;
  date?: string;
}
