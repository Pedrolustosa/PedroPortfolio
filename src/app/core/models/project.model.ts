import { LocalizedString } from '../i18n/locale';

export interface TechnicalDecision {
  title: LocalizedString;
  description: LocalizedString;
}

export interface CaseStudy {
  summary: LocalizedString;
  description: LocalizedString;
  problem: LocalizedString;
  solution: LocalizedString;
  technologies: readonly string[];
  architecture: readonly LocalizedString[];
  decisions: readonly TechnicalDecision[];
  status: LocalizedString;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  featured: boolean;
  teaser: LocalizedString;
  keyTechnologies: readonly string[];
  caseStudy: CaseStudy;
  githubUrl?: string;
  demoUrl?: string;
}
