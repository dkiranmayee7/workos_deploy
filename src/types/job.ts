export type JobType = 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERNSHIP';
export type ApplicationStatus = 'PENDING' | 'REVIEWED' | 'REJECTED' | 'ACCEPTED';

export interface Job {
  id: string;
  companyId: string;
  title: string;
  description: string;
  location: string;
  type: JobType;
  salary: string | null;
  requirements: string[];
  skills: string[];
  isActive: boolean;
  applicationCount: number;
  createdAt: Date;
  updatedAt: Date;
  company?: {
    username: string;
    email: string;
  };
}

export interface JobApplication {
  id: string;
  jobId: string;
  userId: string;
  coverLetter: string | null;
  status: ApplicationStatus;
  appliedAt: Date;
}
