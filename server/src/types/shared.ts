export type SkillCategory = 'USING_NOW' | 'LEARNING' | 'OTHER_SKILLS';

export type ProjectTag = 'coded' | 'designed';

export interface ISocialLink {
  platform: 'email' | 'github' | 'linkedin' | 'facebook' | 'instagram';
  label: string;
  url: string;
}

export interface IServiceItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'design' | 'development' | 'maintenance';
}

export interface IProfileDTO {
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
  services: IServiceItem[];
  contactIntro: string;
  socialLinks: ISocialLink[];
  footerCopyright: string;
}

export interface ISkillDTO {
  _id?: string;
  name: string;
  category: SkillCategory;
  iconKey: string;
  order: number;
}

export interface IProjectDTO {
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

export interface IMessageDTO {
  _id?: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status: 'unread' | 'read' | 'archived';
  createdAt?: string;
}
