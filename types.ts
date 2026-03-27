
export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  priceRange: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'web' | 'mobile' | 'branding' | 'dev' | 'uiux';
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  results?: {
    metric: string;
    value: string;
  }[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  content: string;
  avatar: string;
  rating?: number;
  company?: string;
}

export interface Industry {
  name: string;
  icon: string;
  projects: number;
  description: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  monthlyPrice?: string;
  description: string;
  features: string[];
  featured?: boolean;
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category?: 'technical' | 'billing' | 'process' | 'legal';
}

// New interfaces for enhanced features

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image?: string;
  bio: string;
  skills: string[];
  social?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    email?: string;
  };
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  slug: string;
  featured?: boolean;
  author?: string;
  tags?: string[];
}

export interface ClientLogo {
  name: string;
  image?: string;
  icon?: string;
  url?: string;
}

export interface TechStackItem {
  name: string;
  icon?: string;
  color?: string;
  category?: 'frontend' | 'backend' | 'database' | 'devops' | 'mobile' | 'ai';
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  icon?: string;
}
