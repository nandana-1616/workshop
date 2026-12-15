import { socialLinks } from '../data/socialLinks';
import type { PortfolioConfig } from '../types/portfolio';

/**
 * Central Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Social URLs are sourced from src/data/socialLinks.ts.
 * Update email address, resume PDF path, and EmailJS credentials here or via .env.
 */
export const portfolioConfig: PortfolioConfig = {
  person: {
    name: 'Nandana Manoj',
    brand: 'NM.',
    portfolioTitle: 'BEYOND THE CODE.',
    githubUsername: 'nandana-1616',
    fullTitle:
      'Creative Developer | Aspiring Software Developer | Technology Enthusiast',
    tagline: 'A curious mind. A creative perspective. An evolving developer.',
    personalIntro:
      "I'm Nandana, an Information Technology student passionate about exploring technology, solving problems and transforming creative ideas into meaningful digital experiences.",
    heroDescription:
      'I explore ideas, experiment with technology and create meaningful digital experiences through code and creativity.',
    heroRoles: [
      'Creative Developer.',
      'Technology Enthusiast.',
      'Lifelong Learner.',
    ],
    location: 'Vazhakulam, Kerala',
    college: 'Viswajyothi College of Engineering and Technology',
    degree: 'Bachelor of Technology – Information Technology',
    // Provide a PDF path or URL (e.g. '/resume/Nandana_Manoj_Resume.pdf') for direct download.
    resumeUrl: '',
  },

  about: {
    headingLine1: 'NOT JUST A DEVELOPER.',
    headingLine2: 'A CONTINUOUS EXPLORER.',
    paragraphs: [
      "I'm currently pursuing my B.Tech in Information Technology at Viswajyothi College of Engineering and Technology.",
      'I enjoy exploring new technologies, developing creative solutions, and continuously improving my technical and interpersonal skills.',
      'Beyond coding, I am interested in communication, teamwork, event coordination and discovering opportunities that help me grow personally and professionally.',
      'I believe in continuous learning, curiosity and turning challenges into opportunities.',
    ],
    strengths: [
      'Creative Problem Solving',
      'Continuous Learning Mindset',
      'Teamwork & Event Coordination',
      'Clear Communication',
    ],
    highlights: [
      {
        label: 'Academic Path',
        value: 'B.Tech in Information Technology',
      },
      {
        label: 'Institution',
        value: 'Viswajyothi College of Engineering and Technology',
      },
      {
        label: 'Philosophy',
        value: 'Curiosity, Creativity & Continuous Growth',
      },
    ],
  },

  contact: {
    heading: "LET'S CREATE SOMETHING GREAT.",
    description:
      "Have an interesting idea, an opportunity or a project in mind? Let's connect and explore possibilities.",
    social: {
      github: socialLinks.github,
      linkedin: socialLinks.linkedin,
      // Replace with your preferred public contact email when ready
      email: 'your.email@example.com',
    },
    emailJs: {
      serviceId:
        import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_EMAILJS_SERVICE_ID',
      templateId:
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_EMAILJS_TEMPLATE_ID',
      publicKey:
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_EMAILJS_PUBLIC_KEY',
    },
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} Nandana Manoj. All rights reserved.`,
    tagline: 'A curious mind. A creative perspective. An evolving developer.',
  },
};

export function isPlaceholderEmail(email: string): boolean {
  return !email || email.includes('example.com');
}

export function isEmailJsConfigured(): boolean {
  const { serviceId, templateId, publicKey } = portfolioConfig.contact.emailJs;
  return (
    Boolean(serviceId && templateId && publicKey) &&
    !serviceId.startsWith('YOUR_') &&
    !templateId.startsWith('YOUR_') &&
    !publicKey.startsWith('YOUR_') &&
    serviceId !== 'your_service_id' &&
    templateId !== 'your_template_id' &&
    publicKey !== 'your_public_key'
  );
}
