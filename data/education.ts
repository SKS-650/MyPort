export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  description: string;
  courses: string[];
}

export const educationData: Education[] = [
  {
    id: '1',
    degree: 'Bachelor of Engineering in Computer Engineering',
    institution: 'Pokhara University',
    location: 'Nepal',
    startDate: '2021-09',
    endDate: '2025-06',
    gpa: '3.9/4.0',
    description:
      'Specializing in Artificial Intelligence, Machine Learning, and IoT systems. Active member of the IEEE Student Branch and the AI Research Club.',
    courses: [
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'Data Structures & Algorithms',
      'Computer Networks',
      'Database Management',
      'IoT Systems',
      'Computer Vision',
      'Cloud Computing',
    ],
  },
];
