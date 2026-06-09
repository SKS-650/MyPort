export type ProjectCategory = 'AI/ML' | 'IoT' | 'Web' | 'Cybersecurity' | 'Research';

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  screenshots?: string[];
  technologies: string[];
  categories: ProjectCategory[];
  githubUrl?: string;
  liveUrl?: string;
  videoUrl?: string;
  featured: boolean;
  date: string;
  features?: string[];
  challenges?: string[];
  lessons?: string[];
  improvements?: string[];
  architecture?: string;
  stats?: { label: string; value: string }[];
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'healthcare-ai-diagnostics',
    title: 'Healthcare AI Diagnostics',
    description: 'AI-powered diagnostic system that analyzes medical images to detect diseases with high accuracy using deep learning.',
    longDescription:
      'A comprehensive healthcare AI solution that leverages convolutional neural networks to analyze medical imaging data. The system can detect various conditions from X-rays and MRI scans with clinical-grade accuracy, providing doctors with AI-assisted insights for faster diagnosis. Built with TensorFlow and deployed via a Flask REST API, the system supports batch processing and real-time inference.',
    image: '/images/projects/healthcare-ai.jpg',
    screenshots: [
      '/images/projects/healthcare-ai/dashboard.jpg',
      '/images/projects/healthcare-ai/results.jpg',
      '/images/projects/healthcare-ai/upload.jpg',
    ],
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'React', 'Docker'],
    categories: ['AI/ML', 'Research'],
    githubUrl: 'https://github.com/shyamkishorsah',
    featured: true,
    date: '2024-03',
    features: [
      'Multi-class disease classification from X-ray and MRI images',
      'Real-time inference with < 500ms response time',
      'Grad-CAM visualizations for model explainability',
      'Batch processing support for hospital workflows',
      'RESTful API with OpenAPI documentation',
    ],
    challenges: [
      'Limited labeled medical imaging data required data augmentation',
      'Balancing model accuracy with inference speed for clinical use',
      'Ensuring HIPAA-compliant data handling in the pipeline',
    ],
    lessons: [
      'Transfer learning dramatically reduces training data requirements',
      'Model explainability is critical for clinical acceptance',
      'Proper data preprocessing is more important than model architecture',
    ],
    improvements: [
      'Implement federated learning for privacy-preserving training',
      'Add support for CT scans and pathology slides',
      'Build mobile app for remote diagnosis in rural clinics',
    ],
    stats: [
      { label: 'Accuracy', value: '94.2%' },
      { label: 'Inference Time', value: '<500ms' },
      { label: 'Disease Classes', value: '12' },
      { label: 'Dataset Size', value: '50K images' },
    ],
  },
  {
    id: '2',
    slug: 'smart-traffic-management',
    title: 'Smart Traffic Management',
    description: 'IoT-based intelligent traffic management system using computer vision and real-time data processing to optimize traffic flow.',
    longDescription:
      'An intelligent traffic control system that uses cameras and IoT sensors to monitor traffic density in real time. Machine learning algorithms dynamically adjust signal timings to minimize congestion and improve urban mobility. The system reduced average wait times by 23% in field trials.',
    image: '/images/projects/smart-traffic.jpg',
    screenshots: [
      '/images/projects/smart-traffic/dashboard.jpg',
      '/images/projects/smart-traffic/sensor.jpg',
    ],
    technologies: ['Python', 'OpenCV', 'Raspberry Pi', 'MQTT', 'TensorFlow Lite', 'Node.js'],
    categories: ['IoT', 'AI/ML'],
    githubUrl: 'https://github.com/shyamkishorsah',
    featured: true,
    date: '2024-01',
    features: [
      'Real-time vehicle counting using YOLOv8 object detection',
      'Dynamic signal timing adjustment based on traffic density',
      'MQTT-based sensor mesh network for scalable deployment',
      'Web dashboard with live traffic visualization',
      '23% reduction in average vehicle wait time',
    ],
    challenges: [
      'Edge inference on Raspberry Pi required model quantization',
      'MQTT message reliability under high-frequency sensor updates',
      'Adapting detection to varying weather and lighting conditions',
    ],
    lessons: [
      'Model quantization with TensorFlow Lite enables viable edge deployment',
      'Asynchronous MQTT patterns prevent bottlenecks in sensor networks',
      'Data-driven signal control outperforms fixed-timing significantly',
    ],
    improvements: [
      'Integrate reinforcement learning for multi-intersection coordination',
      'Add pedestrian and cyclist detection',
      'Build predictive congestion alerts from historical patterns',
    ],
    stats: [
      { label: 'Wait Reduction', value: '23%' },
      { label: 'Intersections', value: '4' },
      { label: 'Sensor Nodes', value: '12' },
      { label: 'FPS on Pi', value: '15 FPS' },
    ],
  },
  {
    id: '3',
    slug: 'skin-disease-detection',
    title: 'Skin Disease Detection',
    description: 'Deep learning model for detecting and classifying skin diseases from dermoscopy images with 94%+ accuracy.',
    longDescription:
      'A deep learning-based dermatology assistant that classifies skin lesions using transfer learning on ResNet-50. Trained on the ISIC 2020 dataset, the model achieves over 94% accuracy on 7 major skin disease categories. The Streamlit web interface makes it accessible to medical students and researchers.',
    image: '/images/projects/skin-disease.jpg',
    technologies: ['Python', 'PyTorch', 'Scikit-Learn', 'OpenCV', 'Streamlit'],
    categories: ['AI/ML', 'Research'],
    githubUrl: 'https://github.com/shyamkishorsah',
    featured: true,
    date: '2023-11',
    features: [
      '7-class skin lesion classification (melanoma, nevus, BCC, etc.)',
      'Grad-CAM visualization highlighting suspicious regions',
      'Streamlit web interface for easy clinical testing',
      'SHAP values for per-prediction feature importance',
      'Model calibration for reliable probability estimates',
    ],
    challenges: [
      'Severe class imbalance in the ISIC dataset required oversampling',
      'Distinguishing visually similar lesion types (melanoma vs. nevus)',
      'Ensuring model does not overfit to imaging artifacts',
    ],
    lessons: [
      'Weighted loss functions effectively handle class imbalance',
      'Grad-CAM provides clinically meaningful visual explanations',
      'Ensemble methods reliably boost single-model accuracy',
    ],
    improvements: [
      'Deploy as a mobile app for field dermatology screening',
      'Expand to 23 disease classes with multi-label support',
      'Add patient history integration for longitudinal tracking',
    ],
    stats: [
      { label: 'Accuracy', value: '94.2%' },
      { label: 'Disease Classes', value: '7' },
      { label: 'Training Images', value: '33K' },
      { label: 'Model', value: 'ResNet-50' },
    ],
  },
  {
    id: '4',
    slug: 'iot-home-automation',
    title: 'IoT Home Automation',
    description: 'Smart home automation system using ESP32 and MQTT protocol for controlling and monitoring home appliances remotely.',
    longDescription:
      'A comprehensive home automation solution built with ESP32 microcontrollers and MQTT messaging protocol. Features include voice control, remote access via mobile app, energy monitoring, and automated routines based on time and sensor data.',
    image: '/images/projects/iot-home.jpg',
    technologies: ['ESP32', 'Arduino', 'MQTT', 'Node.js', 'React Native', 'Firebase'],
    categories: ['IoT'],
    githubUrl: 'https://github.com/shyamkishorsah',
    featured: false,
    date: '2023-08',
    features: [
      'Remote appliance control via mobile app (iOS & Android)',
      'Voice command integration with Google Assistant',
      'Real-time energy usage monitoring and analytics',
      'Automated routines based on time schedules and sensor events',
      'Firebase push notifications for security alerts',
    ],
    challenges: [
      'Wi-Fi reconnection reliability on ESP32 in noisy RF environments',
      'Reducing power consumption for always-on sensor nodes',
      'Securing MQTT communications with TLS certificates',
    ],
    lessons: [
      'Persistent MQTT sessions improve reconnection reliability',
      'Deep sleep modes dramatically extend battery life',
      'Local MQTT broker backup prevents cloud-outage disruption',
    ],
    improvements: [
      'Add machine learning for predictive automation',
      'Integrate Zigbee/Z-Wave for broader device compatibility',
      'Build energy saving recommendations with AI insights',
    ],
    stats: [
      { label: 'Devices', value: '15+' },
      { label: 'Latency', value: '<200ms' },
      { label: 'Uptime', value: '99.2%' },
      { label: 'Energy Saved', value: '18%' },
    ],
  },
  {
    id: '5',
    slug: 'portfolio-website',
    title: 'Portfolio Website',
    description: 'A modern, responsive personal portfolio website built with Next.js, TypeScript, and Framer Motion.',
    longDescription:
      'This portfolio website showcases my projects, skills, and achievements. Built with Next.js 16, TypeScript, Tailwind CSS v4, and Framer Motion for smooth animations. Features dark/light theme, MDX blog system, GitHub integration, responsive design, and full SEO optimization.',
    image: '/images/projects/portfolio.jpg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'MDX', 'Vercel'],
    categories: ['Web'],
    githubUrl: 'https://github.com/shyamkishorsah',
    liveUrl: '#',
    featured: false,
    date: '2024-06',
    features: [
      'Dark/light theme with next-themes',
      'MDX-powered blog with syntax highlighting',
      'GitHub API integration for live stats',
      'Framer Motion page transitions and scroll animations',
      'Full SEO with Open Graph and sitemap',
    ],
    improvements: [
      'Add visitor analytics dashboard',
      'Implement comment system for blog posts',
      'Add multilingual support (English/Nepali)',
    ],
    stats: [
      { label: 'Lighthouse', value: '98/100' },
      { label: 'Load Time', value: '<1.2s' },
      { label: 'Components', value: '40+' },
      { label: 'Pages', value: '10+' },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
