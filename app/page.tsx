import Navbar from '@/components/navbar/Navbar';
import Hero from '@/components/hero/Hero';
import About from '@/components/about/About';
import Skills from '@/components/skills/Skills';
import Projects from '@/components/projects/Projects';
import Achievements from '@/components/achievements/Achievements';
import Certifications from '@/components/certifications/Certifications';
import CareerTimeline from '@/components/timeline/CareerTimeline';
import GithubStats from '@/components/github/GithubStats';
import VisitorAnalytics from '@/components/analytics/VisitorAnalytics';
import Contact from '@/components/contact/Contact';
import Footer from '@/components/footer/Footer';
import { getGitHubRepos, getGitHubStats } from '@/lib/github';
import dynamic from 'next/dynamic';

const PortfolioAssistant = dynamic(() => import('@/components/ai/PortfolioAssistant'), { ssr: false, loading: () => null });
const DeveloperTerminal = dynamic(() => import('@/components/terminal/DeveloperTerminal'), { ssr: false, loading: () => null });
const PersonalDashboard = dynamic(() => import('@/components/dashboard/PersonalDashboard'), { ssr: false, loading: () => null });
const AIShowcase = dynamic(() => import('@/components/showcase/AIShowcase'), { ssr: false, loading: () => null });
const CareerRoadmap = dynamic(() => import('@/components/roadmap/CareerRoadmap'), { ssr: false, loading: () => null });

export default async function Home() {
  // Fetch GitHub data server-side with graceful fallback
  const [repos, stats] = await Promise.all([
    getGitHubRepos().catch(() => []),
    getGitHubStats().catch(() => ({
      totalStars: 0, totalForks: 0, totalRepos: 0,
      followers: 0, following: 0, languages: {},
    })),
  ]);

  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* Stage 3: premium SaaS surfaces */}
        <PortfolioAssistant />
        <DeveloperTerminal />
        <PersonalDashboard githubStats={stats} />
        <AIShowcase />
        <CareerRoadmap />

        {/* Stage 1/2: existing portfolio functionality */}
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <GithubStats repos={repos} stats={stats} />
        <VisitorAnalytics />
        <CareerTimeline />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
