/** Shared content contracts. Every editable data file in src/content conforms to these. */

export type SectionId =
  | 'top'
  | 'technologies'
  | 'services'
  | 'projects'
  | 'process'
  | 'team'
  | 'faq'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export interface SectionCopy {
  id: SectionId;
  title: string;
  description: string;
}

export type SocialId = 'linkedin' | 'github' | 'website' | 'x' | 'instagram' | 'telegram';

export interface SocialLink {
  id: SocialId;
  label: string;
  /** null = not configured yet; the link is hidden everywhere. */
  href: string | null;
}

export type TechIconName = 'nextjs' | 'react';

export interface TechnologyItem {
  id: string;
  name: string;
  icon?: TechIconName;
  /** Short note shown under the name, e.g. where the technology is confirmed. */
  note?: string;
}

export interface TechnologyCategory {
  id: string;
  title: string;
  summary: string;
  /** Only add technologies the team has confirmed. An empty list renders a graceful empty slot. */
  items: TechnologyItem[];
}

export type ServiceVisualKind = 'systems' | 'intelligence' | 'mobile';

export interface Service {
  id: string;
  title: string;
  summary: string;
  capabilities: string[];
  visual: ServiceVisualKind;
}

export type ProjectStatus = 'live' | 'in-progress' | 'concept';

export interface Project {
  id: string;
  name: string;
  description: string;
  category: string;
  technologies: string[];
  status: ProjectStatus;
  thumbnail?: { src: string; alt: string; width: number; height: number };
  url?: string;
  caseStudyUrl?: string;
  featured?: boolean;
}

export interface ProcessStep {
  id: string;
  title: string;
  summary: string;
  outcome: string;
}

export interface TeamMember {
  id: string;
  /** Latin display name (canonical). */
  name: string;
  nameFa: string;
  /** Two Latin letters used for the typographic avatar. */
  monogram: string;
  role: string | null;
  bio: string | null;
  skills: string[];
  expertise: string[];
  socials: { linkedin?: string; github?: string; website?: string };
  portrait?: { src: string; alt: string } | null;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProjectTypeOption {
  value: string;
  label: string;
}

export interface ContactConfig {
  /** null = destination not configured; the form says so plainly. */
  email: string | null;
  projectTypes: ProjectTypeOption[];
}
