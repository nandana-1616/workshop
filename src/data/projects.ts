import type { ProjectItem } from '../types/portfolio';

export const projects: ProjectItem[] = [
  {
    id: 'smartcart-ai',
    code: 'PROJECT 01',
    slug: 'smartcart-ai',
    title: 'SMARTCART AI',
    subtitle: 'AI-Powered Smart Shopping Assistant',
    description:
      'An AI-powered smart shopping assistant that helps users plan purchases based on budget, preferences, shopping purpose and seasonal requirements.',
    longDescription:
      'SmartCart AI blends intelligent OpenAI-powered recommendations with structured budget planning. Engineered with Node.js, Express.js, and MongoDB, it guides shoppers around spending limits, festival or seasonal contexts, reminders, and smart product filtering.',
    features: [
      'AI shopping recommendations',
      'Budget-based shopping plans',
      'Festival and seasonal recommendations',
      'Shopping reminders',
      'Product filtering',
      'Personalized shopping experience',
    ],
    technologies: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'HTML',
      'CSS',
      'JavaScript',
      'OpenAI API',
    ],
    // Editable placeholder: paste dedicated repository URL when available
    githubUrl: '',
    // Editable placeholder: paste live demo URL when deployed
    liveDemoUrl: '',
    category: 'AI & Full-Stack Experiment',
    accent: 'violet',
  },
  {
    id: 'saferoute',
    code: 'PROJECT 02',
    slug: 'saferoute',
    title: 'SAFEROUTE',
    subtitle: 'ETA + Destination Alarm',
    description:
      'A smart journey monitoring application designed to improve travel awareness through location tracking, estimated arrival time and destination alerts.',
    longDescription:
      'SafeRoute enhances travel confidence by combining live location tracking, dynamic estimated arrival calculations via the Google Maps API, and proximity destination alarms—backed by Firebase authentication and emergency location sharing.',
    features: [
      'Location tracking',
      'Estimated arrival time',
      'Destination alarm',
      'Emergency location sharing',
      'Firebase authentication',
    ],
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Firebase',
      'Google Maps API',
    ],
    // Editable placeholder: paste dedicated repository URL when available
    githubUrl: '',
    // Editable placeholder: paste live demo URL when deployed
    liveDemoUrl: '',
    category: 'Geolocation & Travel Safety',
    accent: 'blue',
  },
];
