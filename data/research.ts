import type { Publication, ResearchItem } from '@/types';

export const researchItems: ResearchItem[] = [
  {
    id: '1',
    title: 'AI-Powered Early Disease Detection using Deep Learning',
    description:
      'Investigating convolutional neural network architectures for multi-class medical image classification, focusing on early-stage disease detection with limited annotated datasets using semi-supervised learning.',
    status: 'ongoing',
    area: 'Medical AI',
    date: '2024-01',
    tags: ['Deep Learning', 'CNN', 'Medical Imaging', 'Transfer Learning'],
  },
  {
    id: '2',
    title: 'Federated Learning for Privacy-Preserving Healthcare',
    description:
      'Exploring federated learning approaches that enable collaborative AI model training across hospitals without sharing sensitive patient data, preserving privacy while improving model generalization.',
    status: 'planned',
    area: 'Federated Learning',
    date: '2024-06',
    tags: ['Federated Learning', 'Privacy', 'Healthcare', 'Distributed AI'],
  },
  {
    id: '3',
    title: 'Lightweight Neural Networks for IoT Edge Inference',
    description:
      'Research into model compression techniques to deploy efficient ML models on resource-constrained IoT devices like Arduino and ESP32.',
    status: 'ongoing',
    area: 'Edge AI / IoT',
    date: '2023-09',
    tags: ['Edge AI', 'Model Compression', 'TensorFlow Lite', 'IoT'],
  },
  {
    id: '4',
    title: 'Explainable AI for Skin Disease Classification',
    description:
      'Applying Grad-CAM and SHAP techniques to provide visual explanations for dermatology AI predictions, increasing clinical trust and interpretability of deep learning models.',
    status: 'completed',
    area: 'Explainable AI',
    date: '2023-11',
    tags: ['XAI', 'Grad-CAM', 'SHAP', 'Dermatology'],
  },
  {
    id: '5',
    title: 'Real-Time Traffic Optimization with Reinforcement Learning',
    description:
      'Designing a multi-agent reinforcement learning framework for adaptive traffic signal control that responds dynamically to real-time vehicle density data from IoT sensors.',
    status: 'planned',
    area: 'Reinforcement Learning',
    date: '2025-01',
    tags: ['Reinforcement Learning', 'Smart City', 'Multi-Agent', 'Optimization'],
  },
];

export const publications: Publication[] = [
  {
    id: '1',
    title: 'Deep Learning-Based Skin Lesion Classification Using Transfer Learning on ResNet-50',
    authors: ['Shyam Kishor Sah', 'Dr. Rajesh Kumar Sharma'],
    venue: 'National Engineering Conference 2024',
    year: 2024,
    abstract:
      'This paper presents a deep learning approach for automated skin lesion classification using transfer learning on ResNet-50. Our model achieves 94.2% accuracy on the ISIC 2020 dataset across 7 categories, outperforming baseline models by 8.3%.',
    type: 'paper',
  },
  {
    id: '2',
    title: 'IoT-Based Smart Traffic Management Using Computer Vision',
    authors: ['Shyam Kishor Sah', 'Bikash Thapa'],
    venue: 'IEEE Student Conference on Research and Development 2023',
    year: 2023,
    abstract:
      'We propose an intelligent traffic management system combining IoT sensors and computer vision to adaptively control traffic signals. Field trials showed a 23% reduction in average wait time compared to fixed-timing systems.',
    type: 'paper',
  },
];

export const researchInterests = [
  { icon: 'AI', title: 'Deep Learning & Neural Networks', description: 'CNNs, RNNs, Transformers for real-world applications' },
  { icon: 'MED', title: 'AI in Healthcare', description: 'Medical imaging, disease prediction, clinical decision support' },
  { icon: 'IOT', title: 'Edge AI & IoT', description: 'Efficient ML on resource-constrained embedded systems' },
  { icon: 'XAI', title: 'Explainable AI', description: 'Interpretability and transparency in AI decision-making' },
  { icon: 'CITY', title: 'Smart City Systems', description: 'AI-driven urban mobility, energy, and infrastructure' },
  { icon: 'PRIV', title: 'Privacy-Preserving ML', description: 'Federated learning, differential privacy techniques' },
];

export const futureGoals = [
  'Publish research in IEEE/Springer journals on medical AI',
  'Pursue PhD in Artificial Intelligence or Computer Vision',
  'Develop open-source AI tools for healthcare in developing nations',
  'Contribute to AI policy and ethics frameworks',
  'Build AI systems that directly impact rural communities in Nepal',
];
