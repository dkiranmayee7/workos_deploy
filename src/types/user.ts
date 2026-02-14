export type SkillLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT';

export interface User {
  id: string;
  email: string;
  username: string;
  role: 'STUDENT' | 'COMPANY';
  companyName?: string | null;
  companyLogo?: string | null;
  companyDescription?: string | null;
  companyWebsite?: string | null;
  skillLevel?: SkillLevel | null;
  assessmentScore?: number | null;
  assessmentTakenAt?: Date | null;
  githubUsername?: string | null;
  createdAt: Date;
}

export interface SessionData {
  userId: string;
  username: string;
  email: string;
  role: 'STUDENT' | 'COMPANY';
  isLoggedIn: boolean;
}
