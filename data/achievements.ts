export type AchievementCategory = 'GPA' | 'Award' | 'Competition' | 'Hackathon' | 'Recognition';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: AchievementCategory;
  date: string;
  image?: string;
  issuer?: string;
  rank?: string;
}

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'Academic Excellence – 3.9 GPA',
    description: 'Maintained a 3.9/4.0 GPA throughout the Computer Engineering program, consistently ranking in the top 5% of the class.',
    category: 'GPA',
    date: '2024-06',
    issuer: 'Department of Computer Engineering',
    image: '/images/achievements/gpa/gpa-cert.jpg',
  },
  {
    id: '2',
    title: 'Best Research Paper Award',
    description: 'Awarded Best Research Paper for "AI-Powered Early Disease Detection using Deep Learning" at the National Engineering Conference.',
    category: 'Award',
    date: '2024-03',
    issuer: 'National Engineering Conference',
    image: '/images/achievements/awards/research-award.jpg',
  },
  {
    id: '3',
    title: '1st Place – National AI Competition',
    description: 'Won first place at the National AI Competition with the Healthcare AI Diagnostics project, competing against 200+ teams.',
    category: 'Competition',
    date: '2024-02',
    issuer: 'Nepal AI Society',
    rank: '1st Place',
    image: '/images/achievements/competitions/ai-competition.jpg',
  },
  {
    id: '4',
    title: 'HackTech 2023 Winner',
    description: 'Led a 4-member team to win HackTech 2023 with the Smart Traffic Management system, solving real-world urban mobility challenges.',
    category: 'Hackathon',
    date: '2023-10',
    issuer: 'HackTech Nepal',
    rank: '1st Place',
    image: '/images/achievements/hackathons/hacktech.jpg',
  },
  {
    id: '5',
    title: 'Merit Scholarship Recipient',
    description: 'Awarded the prestigious Merit Scholarship for outstanding academic performance and contribution to research activities.',
    category: 'Recognition',
    date: '2023-09',
    issuer: 'Pokhara University',
    image: '/images/achievements/recognitions/scholarship.jpg',
  },
  {
    id: '6',
    title: '2nd Place – IoT Innovation Challenge',
    description: 'Secured second place at the IoT Innovation Challenge with the Smart Home Automation project.',
    category: 'Competition',
    date: '2023-07',
    issuer: 'IEEE Student Branch',
    rank: '2nd Place',
    image: '/images/achievements/competitions/iot-challenge.jpg',
  },
];
