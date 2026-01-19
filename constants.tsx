import { 
  Code2, 
  Server, 
  Cloud, 
  ShieldCheck, 
  Layout, 
  Database, 
  GitBranch, 
  Linkedin, 
  Mail, 
  Github 
} from 'lucide-react';
import { Project, SkillCategory, SocialLink } from './types';

// --- Contenu Rédactionnel ---

export const HERO_CONTENT = {
  title: "Expert en Informatique & Systèmes d'Information",
  subtitle: "Je conçois, pilote et développe des architectures web complexes.",
  description: "Diplômé RNCP Niveau 7 (EPSI). Spécialisé dans l'écosystème React/Next.js et les architectures Cloud scalables. Je transforme des besoins métiers critiques en solutions techniques maintenable.",
  ctaPrimary: "Voir mes projets",
  ctaSecondary: "Me contacter"
};

export const ABOUT_CONTENT = {
  title: "Vision & Expertise",
  paragraphs: [
    "Expert en ingénierie logicielle titulaire d'un titre RNCP Niveau 7, je dispose d'une vision transverse des Systèmes d'Information, alliant maîtrise technique opérationnelle et capacité de pilotage stratégique.",
    "Mon parcours m'a amené à concevoir des architectures modulaires et à interconnecter des systèmes (CRM, ERP, API tierces). Je privilégie un code maintenable (Clean Code) et des infrastructures résilientes."
  ]
};

// --- Données Compétences ---

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: "Développement Front-End",
    icon: Layout,
    skills: ["ReactJS", "NextJS", "TypeScript", "VueJS", "Tailwind CSS", "MUI"]
  },
  {
    title: "Back-End & API",
    icon: Server,
    skills: ["NestJS", "Node.js", "Laravel", "Symfony", "Python", "API REST", "Microservices"]
  },
  {
    title: "Architecture & SI",
    icon: Database,
    skills: ["UML / Merise", "Design Patterns", "Clean Code"]
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: ["Docker", "CI/CD (GitLab/GitHub)", "Microsoft Azure", "AWS", "GCP"]
  },
  {
    title: "Sécurité",
    icon: ShieldCheck,
    skills: ["OAuth2 / JWT", "Authentification"]
  },
  {
    title: "Outils & Méthodes",
    icon: GitBranch,
    skills: ["Git", "Agile / Scrum", "Tests (Cypress)"]
  }
];

// --- Données Projets ---

export const PROJECTS_DATA: Project[] = [
  {
    id: 'yuzucorp',
    title: "Architecture Modulaire & Intégration CRM",
    role: "Développeur Web Cadre (Alternance)",
    company: "YuzuCorp",
    context: "Conception d'un écosystème interconnecté pour optimiser les flux de données commerciaux.",
    description: "Développement d'une plateforme multi-modules facilitant l'interfaçage avec Hubspot. Orchestration de la migration de données critiques entre différents SI.",
    technologies: ["React", "TypeScript", "NextJS", "MUI", "NestJS", "Azure", "Hubspot API"],
    results: [
      "Création de passerelles de migration Hubspot <-> Everwin SX.",
      "Module de génération de devis EBP intégré directement dans l'UI Hubspot.",
      "Déploiement continu (CI/CD) sur Microsoft Azure."
    ]
  },
  {
    id: 'aquilapp',
    title: "Refonte & Modernisation d'Applications",
    role: "Développeur Web (Alternance)",
    company: "Aquil'App",
    context: "Intervention sur plusieurs projets clients nécessitant refonte technique et assurance qualité.",
    description: "Pilotage de la refonte d'applications legacy vers une stack moderne React/Laravel. Mise en place de stratégies de tests automatisés pour garantir la stabilité.",
    technologies: ["React", "TypeScript", "NextJS", "Laravel", "Cypress", "MUI"],
    results: [
      "Refonte complète de l'application GroupeSF (Legacy -> NextJS/Laravel).",
      "Développement de features métier pour l'application Ladesion.",
      "Correction et stabilisation des applications Graads et TimeTable."
    ]
  },
  {
    id: 'digitalusor',
    title: "IoT & Automatisation de Services",
    role: "Stagiaire Développeur",
    company: "DigitalUsor",
    context: "Développement de solutions connectées pour l'automatisation de tâches physiques.",
    description: "Conception de micro-services déclenchés par interaction physique (Bouton connecté) pour l'envoi de fichiers et la messagerie automatisée.",
    technologies: ["PHP", "Symfony", "IoT", "API"],
    results: [
      "Mise en production du service ButtonHop.",
      "Automatisation complète des flux d'envoi de fichiers.",
      "Gestion des triggers matériels via backend Symfony."
    ]
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/cameron-leconte", // Placeholder
    icon: Linkedin
  },
  {
    name: "Email",
    url: "mailto:cameron.leconte06@gmail.com", // Placeholder
    icon: Mail
  }
];