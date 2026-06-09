export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issuerLogo?: string;
  date: string;
  image?: string;
  pdfUrl?: string;
  credentialUrl?: string;
  category: string;
}

export const certificates: Certificate[] = [
  {
    id: '1',
    title: 'TensorFlow Developer Certificate',
    issuer: 'Google',
    date: '2024-01',
    image: '/images/certifications/tensorflow/tensorflow-cert.jpg',
    credentialUrl: 'https://www.tensorflow.org/certificate',
    category: 'AI/ML',
  },
  {
    id: '2',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM / Coursera',
    date: '2023-11',
    image: '/images/certifications/python/python-cert.jpg',
    credentialUrl: 'https://www.coursera.org',
    category: 'Programming',
  },
  {
    id: '3',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services',
    date: '2023-09',
    image: '/images/certifications/aws/aws-cert.jpg',
    credentialUrl: 'https://aws.amazon.com/certification',
    category: 'Cloud',
  },
  {
    id: '4',
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco',
    date: '2023-06',
    image: '/images/certifications/cisco/cisco-cert.jpg',
    credentialUrl: 'https://www.cisco.com/c/en/us/training-events/training-certifications',
    category: 'Networking',
  },
  {
    id: '5',
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI / Coursera',
    date: '2024-03',
    image: '/images/certifications/ml-certificates/ml-spec.jpg',
    credentialUrl: 'https://www.coursera.org',
    category: 'AI/ML',
  },
  {
    id: '6',
    title: 'Deep Learning Specialization',
    issuer: 'DeepLearning.AI',
    date: '2024-02',
    image: '/images/certifications/ml-certificates/dl-spec.jpg',
    credentialUrl: 'https://www.coursera.org',
    category: 'AI/ML',
  },
];
