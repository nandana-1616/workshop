import type { InterestItem, SkillCategory } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    orbitLabel: '01 / CORE CODE',
    description:
      'Multi-paradigm languages for algorithmic problem solving and software foundations.',
    iconName: 'code',
    accent: 'violet',
    skills: [
      {
        name: 'C',
        note: 'Low-level memory concepts, pointers, and structured logic.',
      },
      {
        name: 'Python',
        note: 'Rapid prototyping, scripting, and clean problem-solving.',
      },
      {
        name: 'Java',
        note: 'Object-oriented design principles and modular architecture.',
      },
      {
        name: 'JavaScript',
        note: 'Dynamic web behavior, asynchronous APIs, and interactive logic.',
      },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    orbitLabel: '02 / INTERFACES',
    description:
      'Crafting responsive, expressive, and component-driven digital experiences.',
    iconName: 'globe',
    accent: 'blue',
    skills: [
      {
        name: 'HTML',
        note: 'Semantic, accessible document structure for the modern web.',
      },
      {
        name: 'CSS',
        note: 'Responsive grids, modern layouts, and visual polish.',
      },
      {
        name: 'JavaScript',
        note: 'Interactive DOM workflows and client-side application state.',
      },
      {
        name: 'React',
        note: 'Reusable UI components, hooks, and smooth motion interfaces.',
      },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    orbitLabel: '03 / DATA LAYER',
    description:
      'Designing structured schemas and real-time cloud-backed storage.',
    iconName: 'database',
    accent: 'violet',
    skills: [
      {
        name: 'MongoDB',
        note: 'Flexible document storage for full-stack JavaScript applications.',
      },
      {
        name: 'MySQL',
        note: 'Relational schema modeling and structured SQL queries.',
      },
      {
        name: 'Firebase',
        note: 'Authentication and real-time cloud services for web apps.',
      },
    ],
  },
  {
    id: 'core-subjects',
    title: 'Core Subjects',
    orbitLabel: '04 / CS THEORY',
    description:
      'Engineering principles powering efficient, reliable software systems.',
    iconName: 'cpu',
    accent: 'blue',
    skills: [
      {
        name: 'Data Structures',
        note: 'Organizing and traversing data for optimal performance.',
      },
      {
        name: 'DBMS',
        note: 'Normalization, transactions, and database design theory.',
      },
      {
        name: 'Operating Systems',
        note: 'Process scheduling, memory management, and concurrency basics.',
      },
      {
        name: 'Computer Networks',
        note: 'Protocols, routing fundamentals, and web communication layers.',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    orbitLabel: '05 / WORKFLOW',
    description:
      'Version control and collaborative development workflows.',
    iconName: 'wrench',
    accent: 'violet',
    skills: [
      {
        name: 'Git',
        note: 'Branching, clean commit history, and iterative version tracking.',
      },
      {
        name: 'GitHub',
        note: 'Repository hosting, collaboration, and open project sharing.',
      },
    ],
  },
];

export const tickerTechnologies: string[] = [
  'React',
  'TypeScript',
  'JavaScript',
  'Python',
  'Java',
  'C',
  'HTML & CSS',
  'MongoDB',
  'MySQL',
  'Firebase',
  'Data Structures',
  'DBMS',
  'Operating Systems',
  'Computer Networks',
  'Git & GitHub',
  'Creative Thinking',
];

export const interests: InterestItem[] = [
  {
    name: 'Reading',
    description:
      'Exploring books, stories, and tech insights that expand perspective.',
    iconName: 'book',
  },
  {
    name: 'Coding',
    description:
      'Turning curiosity into interactive, cleanly engineered solutions.',
    iconName: 'code',
  },
  {
    name: 'Exploring New Technologies',
    description:
      'Experimenting with emerging tools, frameworks, and AI capabilities.',
    iconName: 'cpu',
  },
  {
    name: 'Sports',
    description:
      'Building resilience, energy, and competitive spirit beyond the screen.',
    iconName: 'trophy',
  },
  {
    name: 'Learning New Skills',
    description:
      'Embracing every opportunity to pick up fresh technical and creative abilities.',
    iconName: 'sparkles',
  },
  {
    name: 'Communication',
    description:
      'Connecting ideas clearly with peers, mentors, and audiences.',
    iconName: 'message',
  },
  {
    name: 'Organizing Events',
    description:
      'Coordinating people, schedules, and collaborative team experiences.',
    iconName: 'calendar',
  },
];
