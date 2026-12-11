export type JobType = 'full-time' | 'part-time' | 'contract' | 'internship';
export type JobCategory = 'frontend' | 'backend' | 'fullstack' | 'mobile' | 'devops' | 'ai-ml';
export type ExperienceLevel = 'junior' | 'mid' | 'senior' | 'lead';

export interface Company {
  name: string;
  logo?: string | null;
  website?: string | null;
}

export interface Job {
  id: string;
  userId: string;
  title: string;
  company: Company;
  location: string;
  isRemote: boolean;
  jobType: JobType;
  category: JobCategory;
  experienceLevel: ExperienceLevel;
  salaryMin?: number | null;
  salaryMax?: number | null;
  currency: string;
  description: string;
  requirements: string[];
  tags: string[];
  applyUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface JobsListResponse {
  jobs: Job[];
  total: number;
  pagination: PaginationMeta;
}

export interface ApiErrorPayload {
  error: string;
  details?: Record<string, string[]>;
}

export interface JobFormInput {
  title: string;
  companyName: string;
  companyLogo?: string | null;
  companyWebsite?: string | null;
  location: string;
  isRemote: boolean;
  jobType: JobType;
  category: JobCategory;
  experienceLevel: ExperienceLevel;
  salaryMin?: number | null;
  salaryMax?: number | null;
  currency: string;
  description: string;
  requirements: string[];
  tags: string[];
  applyUrl: string;
}
