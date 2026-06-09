export interface Skill {
  name: string;
  level: number;
  icon?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'CODE',
    color: 'from-violet-500 to-purple-600',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'C', level: 80 },
      { name: 'C++', level: 75 },
      { name: 'JavaScript', level: 82 },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML',
    icon: 'AI',
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'TensorFlow', level: 85 },
      { name: 'PyTorch', level: 80 },
      { name: 'Scikit-Learn', level: 88 },
      { name: 'OpenCV', level: 75 },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    icon: 'WEB',
    color: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'HTML / CSS', level: 90 },
      { name: 'React', level: 82 },
      { name: 'Next.js', level: 78 },
      { name: 'JavaScript', level: 82 },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    icon: 'DATA',
    color: 'from-orange-500 to-amber-500',
    skills: [
      { name: 'Pandas', level: 88 },
      { name: 'NumPy', level: 86 },
      { name: 'Matplotlib', level: 82 },
      { name: 'Seaborn', level: 78 },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud',
    icon: 'CLD',
    color: 'from-sky-500 to-blue-600',
    skills: [
      { name: 'AWS', level: 70 },
      { name: 'Cloud Fundamentals', level: 75 },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps',
    icon: 'OPS',
    color: 'from-gray-500 to-slate-600',
    skills: [
      { name: 'Git', level: 88 },
      { name: 'GitHub', level: 88 },
      { name: 'Docker', level: 70 },
    ],
  },
  {
    id: 'iot',
    title: 'IoT',
    icon: 'IOT',
    color: 'from-green-500 to-lime-500',
    skills: [
      { name: 'Arduino', level: 82 },
      { name: 'ESP32', level: 78 },
      { name: 'Raspberry Pi', level: 75 },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    icon: 'SEC',
    color: 'from-red-500 to-rose-600',
    skills: [
      { name: 'Networking', level: 72 },
      { name: 'Security Fundamentals', level: 68 },
    ],
  },
];
