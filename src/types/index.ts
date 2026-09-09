export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
}

export interface Project {
  title: string;
  description: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  isPrivate?: boolean;
  icon: string;
  accentColor: 'blue' | 'teal';
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  location: string;
  icon: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: 'github' | 'linkedin' | 'email' | 'phone';
}
