import { searchDocs, type KnowledgeType } from '@/lib/portfolioKnowledge';

type AssistantIntent =
  | 'who'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'achievements'
  | 'research'
  | 'resume'
  | 'contact'
  | 'help'
  | 'unknown';

function detectIntent(question: string): { intent: AssistantIntent; types?: KnowledgeType[] } {
  const q = question.toLowerCase();

  const has = (...terms: string[]) => terms.some((t) => q.includes(t));

  if (has('who am i', 'who are you', 'about me', 'your name', 'introduce', 'introduction')) return { intent: 'who', types: ['who'] };
  if (has('skills', 'skill', 'technologies', 'tech stack', 'proficiency', 'react', 'next.js', 'tensorflow', 'pytorch', 'iot', 'esp32')) return { intent: 'skills', types: ['skills'] };
  if (has('projects', 'project', 'work', 'portfolio projects', 'github project')) return { intent: 'projects', types: ['projects'] };
  if (has('certifications', 'certification', 'courses', 'coursework', 'credential')) return { intent: 'certifications', types: ['certifications'] };
  if (has('achievements', 'achievement', 'awards', 'award', 'won', 'winner', 'rank', 'placed')) return { intent: 'achievements', types: ['achievements'] };
  if (has('research', 'interests', 'pub', 'paper', 'publication', 'future goals', 'goal')) return { intent: 'research', types: ['research'] };
  if (has('resume', 'cv', 'curriculum vitae', 'download resume', 'apply', 'contact hr')) return { intent: 'resume', types: ['resume'] };
  if (has('contact', 'email', 'reach out', 'how to contact')) return { intent: 'contact' };
  if (has('help', 'commands', 'what can you do', 'options')) return { intent: 'help' };

  return { intent: 'unknown' };
}

export function answerQuestion(question: string) {
  const { intent, types } = detectIntent(question);

  switch (intent) {
    case 'help':
      return {
        title: 'Help',
        answer:
          'Ask me about: who you are, skills, projects, certifications, achievements, research interests, or resume-related questions. Example: “What are my skills in AI/ML?” or “List my certifications.”',
        citations: [],
      };

    case 'who': {
      const docs = searchDocs(question, { types, limit: 3 });
      return {
        title: 'About you',
        answer: docs[0]?.description ?? 'I am Shyam Kishor Sah, a Computer Engineering student specializing in AI/ML, IoT, and full-stack development.',
        citations: docs,
      };
    }

    case 'skills': {
      const docs = searchDocs(question, { types, limit: 6 });
      if (!docs.length) {
        return {
          title: 'Skills',
          answer: 'I can list my skills and technologies. Try: “What are my skills?” or “Show skills in Python / Next.js / TensorFlow.”',
          citations: [],
        };
      }

      // group into bullet-like structure
      const lines = docs.map((d) => `• ${d.title} — ${d.description}`);
      return {
        title: 'Skills & Technologies',
        answer: `Here are the most relevant skills I can share based on your question:\n\n${lines.join('\n')}`,
        citations: docs,
      };
    }

    case 'projects': {
      const docs = searchDocs(question, { types, limit: 6 });
      return {
        title: 'Projects',
        answer:
          docs.length > 0
            ? `Here are matching projects:\n\n${docs
                .map((d) => `• ${d.title} — ${d.description}`)
                .join('\n')}`
            : 'I can help you browse projects. Try: “Show AI/ML projects” or “IoT projects.”',
        citations: docs,
      };
    }

    case 'certifications': {
      const docs = searchDocs(question, { types, limit: 6 });
      return {
        title: 'Certifications',
        answer:
          docs.length > 0
            ? `Relevant certifications:\n\n${docs
                .map((d) => `• ${d.title} (${d.description})`)
                .join('\n')}`
            : 'Try asking: “List my certifications” or “What certifications do I have in AI/ML?”',
        citations: docs,
      };
    }

    case 'achievements': {
      const docs = searchDocs(question, { types, limit: 6 });
      return {
        title: 'Achievements',
        answer:
          docs.length > 0
            ? `Highlights:\n\n${docs.map((d) => `• ${d.title} — ${d.description}`).join('\n')}`
            : 'Try: “What are my achievements?”',
        citations: docs,
      };
    }

    case 'research': {
      const docs = searchDocs(question, { types, limit: 7 });
      return {
        title: 'Research',
        answer:
          docs.length > 0
            ? `Research interests & projects:\n\n${docs
                .map((d) => `• ${d.title} — ${d.description}`)
                .join('\n')}`
            : 'Try: “What are my research interests?” or “What research projects are ongoing?”',
        citations: docs,
      };
    }

    case 'resume': {
      const docs = searchDocs(question, { types, limit: 2 });
      const resumeHref = '/resume';
      return {
        title: 'Resume',
        answer:
          docs[0]?.description ??
          'You can download my resume from the navigation bar / hero section. It contains education, skills, projects, certifications, achievements, and research highlights.',
        citations: docs.map((d) => ({ ...d, href: d.href ?? resumeHref })),
      };
    }

    case 'contact':
      return {
        title: 'Contact',
        answer:
          'You can contact me using the Contact section on this site. If you prefer email, send a message to: shyamkishorsah@gmail.com.',
        citations: [],
      };

    case 'unknown': {
      const docs = searchDocs(question, { limit: 5 });
      if (!docs.length) {
        return {
          title: 'I can help',
          answer:
            'I can answer questions about: skills, projects, certifications, achievements, research interests, and resume-related info. Try rephrasing your question as one of those.',
          citations: [],
        };
      }

      return {
        title: 'Matches found',
        answer: `I found relevant information for your question:\n\n${docs.map((d) => `• ${d.title} — ${d.description}`).join('\n')}`,
        citations: docs,
      };
    }
  }
}

