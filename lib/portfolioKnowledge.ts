import { projects } from '@/data/projects';
import { certificates } from '@/data/certificates';
import { achievements } from '@/data/achievements';
import { researchItems, researchInterests, futureGoals } from '@/data/research';
import { skillCategories } from '@/data/skills';

export type KnowledgeType =
  | 'who'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'achievements'
  | 'research'
  | 'resume';

export type KnowledgeDoc = {
  id: string;
  type: KnowledgeType;
  title: string;
  description: string;
  tags: string[];
  href?: string;
};

function normalize(s: string) {
  return s.toLowerCase().trim();
}

function dedupeBy<T>(arr: T[], keyFn: (t: T) => string) {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const item of arr) {
    const k = keyFn(item);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(item);
  }
  return out;
}

export const portfolioDocs: KnowledgeDoc[] = (() => {
  const whoDoc: KnowledgeDoc = {
    id: 'who',
    type: 'who',
    title: 'Who am I?',
    description:
      'I am Shyam Kishor Sah, a Computer Engineering student specializing in AI/ML, IoT, and full-stack development. I enjoy building intelligent systems, exploring research frontiers, and shipping production-ready software.',
    tags: ['shyam', 'computer engineering', 'ai', 'ml', 'iot', 'full-stack', 'research'],
    href: '/#about',
  };

  const skillsDocs: KnowledgeDoc[] = skillCategories.flatMap((cat) =>
    cat.skills.map((s) => ({
      id: `skill-${cat.id}-${normalize(s.name)}`,
      type: 'skills' as const,
      title: s.name,
      description: `${s.name} within ${cat.title}. Current proficiency: ${s.level}%.`,
      tags: [cat.title, s.name],
      href: '/#skills',
    }))
  );

  const projectDocs: KnowledgeDoc[] = projects.map((p) => ({
    id: `project-${p.id}`,
    type: 'projects' as const,
    title: p.title,
    description: p.description,
    tags: [...p.technologies, ...p.categories],
    href: `/projects/${p.slug}`,
  }));

  const certDocs: KnowledgeDoc[] = certificates.map((c) => ({
    id: `cert-${c.id}`,
    type: 'certifications' as const,
    title: c.title,
    description: `Issuer: ${c.issuer}. Date: ${c.date}. Category: ${c.category}.`,
    tags: [c.category, c.issuer, c.title],
    href: '/#certifications',
  }));

  const achievementDocs: KnowledgeDoc[] = achievements.map((a) => ({
    id: `ach-${a.id}`,
    type: 'achievements' as const,
    title: a.title,
    description: a.description,
    tags: [a.category, a.title, a.issuer ?? ''],
    href: '/#achievements',
  }));

  const researchInterestDocs: KnowledgeDoc[] = researchInterests.map((r, idx) => ({
    id: `ri-${idx}`,
    type: 'research' as const,
    title: r.title,
    description: r.description,
    tags: r.tags ?? [r.title],
    href: '/research',
  }));

  const researchProjectsDocs: KnowledgeDoc[] = researchItems.map((ri) => ({
    id: `rp-${ri.id}`,
    type: 'research' as const,
    title: ri.title,
    description: ri.description,
    tags: [ri.area, ri.status, ...ri.tags],
    href: '/research',
  }));

  const resumeDocs: KnowledgeDoc[] = [
    {
      id: 'resume',
      type: 'resume' as const,
      title: 'Resume',
      description:
        'The resume is available for download from the navigation bar and hero section. It contains education, skills, projects, certifications, achievements, and research highlights.',
      tags: ['resume', 'download'],
      href: '/resume',
    },
    {
      id: 'career-summary',
      type: 'resume' as const,
      title: 'Career summary',
      description:
        'Focus areas: AI/ML engineering, IoT systems, and research-driven development. I aim to grow from engineer to AI engineer to researcher, and eventually to an AI scientist.',
      tags: ['career goals', 'ai engineer', 'researcher'],
      href: '/#timeline',
    },
  ];

  const futureGoalDocs: KnowledgeDoc[] = futureGoals.map((g, idx) => ({
    id: `fg-${idx}`,
    type: 'research' as const,
    title: `Future Goal ${idx + 1}`,
    description: g,
    tags: ['future', 'research'],
    href: '/research',
  }));

  return dedupeBy(
    [
      whoDoc,
      ...skillsDocs,
      ...projectDocs,
      ...certDocs,
      ...achievementDocs,
      ...researchInterestDocs,
      ...researchProjectsDocs,
      ...futureGoalDocs,
      ...resumeDocs,
    ],
    (d) => d.id
  );
})();

export function searchDocs(query: string, opts?: { types?: KnowledgeType[]; limit?: number }) {
  const q = normalize(query);
  if (!q) return [];

  const types = opts?.types;
  const limit = opts?.limit ?? 8;

  const scored = portfolioDocs
    .filter((d) => (!types?.length ? true : types.includes(d.type)))
    .map((d) => {
      const hay = normalize([d.title, d.description, d.tags.join(' ')].join(' '));

      let score = 0;
      if (hay.includes(q)) score += 8;

      // token scoring
      const tokens = q.split(/\s+/).filter(Boolean);
      for (const t of tokens) {
        if (t.length < 2) continue;
        if (normalize(d.title).includes(t)) score += 4;
        if (normalize(d.tags.join(' ')).includes(t)) score += 2;
        if (normalize(d.description).includes(t)) score += 1;
      }

      return { d, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((x) => x.d);
}

