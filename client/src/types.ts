export type SkillCategory = 'USING_NOW' | 'LEARNING' | 'OTHER_SKILLS';

export type ProjectTag = 'coded' | 'designed';

export interface SocialLink {
  platform: 'email' | 'github' | 'linkedin' | 'facebook' | 'instagram';
  label: string;
  url: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'design' | 'development' | 'maintenance';
}

export interface Profile {
  _id?: string;
  greeting: string;
  name: string;
  role: string;
  mobileGreeting: string;
  mobileRole: string;
  heroImageUrl: string;
  mobileHeroImageUrl: string;
  logoText: string;
  itBerriesTitle: string;
  itBerriesSummary: string;
  itBerriesFullText: string;
  itBerriesLinkUrl?: string;
  aboutHeading: string;
  aboutIntro: string;
  aboutExpanded: string;
  services: ServiceItem[];
  contactIntro: string;
  socialLinks: SocialLink[];
  footerCopyright: string;
}

export interface Skill {
  _id?: string;
  name: string;
  category: SkillCategory;
  iconKey: string;
  order: number;
}

export interface Project {
  _id?: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  fullCaseStudy: string;
  tags: ProjectTag[];
  techStack: string[];
  imageUrl: string;
  demoUrl?: string;
  repoUrl?: string;
  featured: boolean;
  defaultHover?: boolean;
  order: number;
}

export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

export interface ContactMessage extends ContactPayload {
  _id: string;
  status: 'unread' | 'read' | 'archived';
  createdAt: string;
}

export interface PortfolioPayload {
  profile: Profile;
  skills: Skill[];
  projects: Project[];
}

export interface AdminStats {
  dbConnected: boolean;
  projects: number;
  skills: number;
  messages: {
    total: number;
    unread: number;
    read: number;
    archived: number;
  };
}
