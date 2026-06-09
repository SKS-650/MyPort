export type TimelineType = 'education' | 'project' | 'achievement' | 'competition' | 'milestone';

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  type: TimelineType;
  icon?: string;
}

export const timelineEvents: TimelineEvent[] = [
  {
    id: '1',
    title: 'Started B.E. Computer Engineering',
    description: 'Enrolled at Pokhara University for Bachelor of Engineering in Computer Engineering.',
    date: '2021-09',
    type: 'education',
    icon: '🎓',
  },
  {
    id: '2',
    title: 'First IoT Project – Smart Home',
    description: 'Built an IoT-based home automation system using ESP32 and MQTT protocol.',
    date: '2022-04',
    type: 'project',
    icon: '🔌',
  },
  {
    id: '3',
    title: 'Python & AI Certifications',
    description: 'Completed Python for Data Science and Machine Learning Specialization on Coursera.',
    date: '2022-09',
    type: 'milestone',
    icon: '📜',
  },
  {
    id: '4',
    title: 'Skin Disease Detection Research',
    description: 'Developed a deep learning model for skin disease detection using PyTorch and transfer learning.',
    date: '2023-03',
    type: 'project',
    icon: '🧪',
  },
  {
    id: '5',
    title: '2nd Place – IoT Innovation Challenge',
    description: 'Secured 2nd place at the IEEE IoT Innovation Challenge with Smart Home Automation.',
    date: '2023-07',
    type: 'competition',
    icon: '🥈',
  },
  {
    id: '6',
    title: 'HackTech 2023 Winner',
    description: 'Led team to 1st place at HackTech Nepal with Smart Traffic Management solution.',
    date: '2023-10',
    type: 'achievement',
    icon: '🏆',
  },
  {
    id: '7',
    title: 'AWS & Cisco Certifications',
    description: 'Achieved AWS Cloud Practitioner and CCNA: Introduction to Networks certifications.',
    date: '2023-11',
    type: 'milestone',
    icon: '☁️',
  },
  {
    id: '8',
    title: 'Healthcare AI Diagnostics Project',
    description: 'Developed AI-powered medical image analysis system for disease detection.',
    date: '2024-01',
    type: 'project',
    icon: '🏥',
  },
  {
    id: '9',
    title: '1st Place – National AI Competition',
    description: 'Won first place at National AI Competition organized by Nepal AI Society.',
    date: '2024-02',
    type: 'competition',
    icon: '🥇',
  },
  {
    id: '10',
    title: 'Best Research Paper Award',
    description: 'Awarded Best Research Paper at the National Engineering Conference.',
    date: '2024-03',
    type: 'achievement',
    icon: '📄',
  },
  {
    id: '11',
    title: 'TensorFlow Developer Certificate',
    description: 'Earned the prestigious TensorFlow Developer Certificate from Google.',
    date: '2024-04',
    type: 'milestone',
    icon: '🤖',
  },
  {
    id: '12',
    title: 'Portfolio Website Launch',
    description: 'Launched professional portfolio website built with Next.js and Framer Motion.',
    date: '2024-06',
    type: 'milestone',
    icon: '🚀',
  },
];
