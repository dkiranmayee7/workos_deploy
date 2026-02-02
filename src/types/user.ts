export interface User {
  id: string;
  email: string;
  username: string;
  role: 'USER' | 'COMPANY';
  githubUsername?: string | null;
  createdAt: Date;
}

export interface SessionData {
  userId: string;
  username: string;
  email: string;
  role: 'USER' | 'COMPANY';
  isLoggedIn: boolean;
}
