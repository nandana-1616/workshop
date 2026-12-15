export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}

export interface EmailJSConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

export interface PortfolioConfig {
  person: {
    name: string;
    brand: string;
    portfolioTitle: string;
    githubUsername: string;
    fullTitle: string;
    tagline: string;
    personalIntro: string;
    heroDescription: string;
    heroRoles: string[];
    location: string;
    college: string;
    degree: string;
    resumeUrl: string;
  };
  about: {
    headingLine1: string;
    headingLine2: string;
    paragraphs: string[];
    strengths: string[];
    highlights: {
      label: string;
      value: string;
    }[];
  };
  contact: {
    heading: string;
    description: string;
    social: SocialLinks;
    emailJs: EmailJSConfig;
  };
  footer: {
    copyright: string;
    tagline: string;
  };
}

export interface SkillItemDetail {
  name: string;
  note: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  orbitLabel: string;
  description: string;
  iconName: 'code' | 'globe' | 'database' | 'cpu' | 'wrench';
  accent: 'violet' | 'blue';
  skills: SkillItemDetail[];
}

export interface ProjectItem {
  id: string;
  code: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  features: string[];
  technologies: string[];
  githubUrl: string;
  liveDemoUrl: string;
  category: string;
  accent: 'violet' | 'blue';
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period?: string;
  status: string;
  description: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: 'trophy' | 'mic';
  accent: 'violet' | 'blue';
}

export interface InterestItem {
  name: string;
  description: string;
  iconName:
    | 'book'
    | 'code'
    | 'cpu'
    | 'trophy'
    | 'sparkles'
    | 'message'
    | 'calendar';
}
