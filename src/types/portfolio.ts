export interface JobExperience {
  title: string;
  company: string;
  period: string;
  mode: string;
  responsibilities: string[];
}

export interface SkillGroup {
  icon: 'code' | 'database' | 'brain' | 'users' | 'chart' | 'globe';
  title: string;
  skills: string[];
}

export interface Service {
  title: string;
  description: string;
  features: string[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
}
