export type Language = 'pl' | 'en';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: 'creative' | 'ecommerce' | 'design-system';
  categoryLabel: {
    pl: string;
    en: string;
  };
  client: string;
  year: string;
  summary: {
    pl: string;
    en: string;
  };
  challenge: {
    pl: string;
    en: string;
  };
  solution: {
    pl: string;
    en: string;
  };
  metrics: {
    pl: ProjectMetric[];
    en: ProjectMetric[];
  };
  techStack: string[];
  imageUrl: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface InquiryFormData {
  projectType: string;
  timeline: string;
  budgetRange: string;
  description: string;
  email: string;
  clientName: string;
}

export interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}
