import { LucideIcon } from 'lucide-react';

export interface Project {
  id: string;
  title: string;
  role: string;
  company: string;
  description: string;
  technologies: string[];
  context: string;
  results: string[];
}

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: LucideIcon;
}