export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
  color: string;
  username?: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com/shyamkishorsah',
    icon: 'Github',
    color: 'hover:text-gray-900 dark:hover:text-white',
    username: 'shyamkishorsah',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/shyamkishorsah',
    icon: 'Linkedin',
    color: 'hover:text-blue-600',
    username: 'shyamkishorsah',
  },
  {
    id: 'email',
    name: 'Email',
    url: 'mailto:shyamkishorsah@gmail.com',
    icon: 'Mail',
    color: 'hover:text-red-500',
    username: 'shyamkishorsah@gmail.com',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    url: 'https://youtube.com/@shyamkishorsah',
    icon: 'Youtube',
    color: 'hover:text-red-600',
    username: '@shyamkishorsah',
  },
  {
    id: 'kaggle',
    name: 'Kaggle',
    url: 'https://kaggle.com/shyamkishorsah',
    icon: 'BarChart2',
    color: 'hover:text-cyan-500',
    username: 'shyamkishorsah',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    url: 'https://leetcode.com/shyamkishorsah',
    icon: 'Code2',
    color: 'hover:text-yellow-500',
    username: 'shyamkishorsah',
  },
  {
    id: 'hackerrank',
    name: 'HackerRank',
    url: 'https://hackerrank.com/shyamkishorsah',
    icon: 'Terminal',
    color: 'hover:text-green-500',
    username: 'shyamkishorsah',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://facebook.com/shyamkishorsah',
    icon: 'Facebook',
    color: 'hover:text-blue-500',
    username: 'shyamkishorsah',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://instagram.com/shyamkishorsah',
    icon: 'Instagram',
    color: 'hover:text-pink-500',
    username: '@shyamkishorsah',
  },
];
