import type { BlogPost } from '@/types';

export const blogPosts: BlogPost[] = [
  {
    slug: 'getting-started-with-tensorflow',
    title: 'Getting Started with TensorFlow: A Practical Guide for Beginners',
    description:
      'A hands-on walkthrough of TensorFlow 2.x fundamentals: tensors, layers, model training, and deploying your first neural network.',
    date: '2024-05-15',
    tags: ['TensorFlow', 'Deep Learning', 'Python', 'Tutorial'],
    category: 'AI/ML',
    readingTime: '8 min read',
    published: true,
    coverImage: '/images/blogs/tensorflow-guide.jpg',
    author: 'Shyam Kishor Sah',
  },
  {
    slug: 'iot-esp32-mqtt-tutorial',
    title: 'Building IoT Projects with ESP32 and MQTT Protocol',
    description:
      'Step-by-step guide to connecting ESP32 microcontrollers to the cloud using MQTT, with real sensor data streaming and remote control.',
    date: '2024-04-20',
    tags: ['ESP32', 'IoT', 'MQTT', 'Arduino', 'Tutorial'],
    category: 'IoT',
    readingTime: '10 min read',
    published: true,
    coverImage: '/images/blogs/esp32-mqtt.jpg',
    author: 'Shyam Kishor Sah',
  },
  {
    slug: 'transfer-learning-pytorch',
    title: 'Transfer Learning with PyTorch: Fine-Tuning ResNet for Custom Datasets',
    description:
      'Learn how to leverage pre-trained ResNet models and fine-tune them on your own image classification tasks with PyTorch.',
    date: '2024-03-10',
    tags: ['PyTorch', 'Transfer Learning', 'Computer Vision', 'ResNet'],
    category: 'AI/ML',
    readingTime: '12 min read',
    published: true,
    coverImage: '/images/blogs/transfer-learning.jpg',
    author: 'Shyam Kishor Sah',
  },
  {
    slug: 'nextjs-portfolio-guide',
    title: 'Building a Professional Portfolio with Next.js 15 and Tailwind CSS',
    description:
      'Complete guide to building a modern developer portfolio using Next.js App Router, TypeScript, Tailwind CSS v4, and Framer Motion.',
    date: '2024-06-01',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Portfolio', 'Web Dev'],
    category: 'Web Dev',
    readingTime: '15 min read',
    published: true,
    coverImage: '/images/blogs/nextjs-portfolio.jpg',
    author: 'Shyam Kishor Sah',
  },
  {
    slug: 'explainable-ai-gradcam',
    title: 'Explainable AI: Visualizing CNN Decisions with Grad-CAM',
    description:
      'Understand what your CNN is looking at using Gradient-weighted Class Activation Mapping for model interpretability.',
    date: '2024-02-14',
    tags: ['XAI', 'Grad-CAM', 'CNN', 'Deep Learning', 'Interpretability'],
    category: 'Research',
    readingTime: '9 min read',
    published: true,
    coverImage: '/images/blogs/gradcam.jpg',
    author: 'Shyam Kishor Sah',
  },
];

export const blogCategories = ['All', 'AI/ML', 'IoT', 'Web Dev', 'Research', 'Tutorial'];

export const allTags = Array.from(new Set(blogPosts.flatMap((p) => p.tags)));
