import { cacheTag } from 'next/cache';
import { cookies } from 'next/headers';
import { API_URL, AUTH_COOKIE_NAME, apiFetch } from '@/lib/env';
import type { AuthUser, Job, JobsListResponse } from '@/types';

async function getBearerToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_COOKIE_NAME)?.value ?? null;
}

export interface ServerSessionResult {
  user: AuthUser | null;
}

export async function getServerSession(): Promise<ServerSessionResult> {
  const token = await getBearerToken();
  if (!token) {
    return { user: null };
  }

  try {
    const res = await apiFetch(`${API_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });

    if (!res.ok) {
      return { user: null };
    }

    const data = (await res.json()) as { user: AuthUser };
    return { user: data.user };
  } catch {
    return { user: null };
  }
}

export interface ServerJobsParams {
  q?: string;
  category?: string;
  jobType?: string;
  location?: string;
  remote?: string;
  page?: number;
  limit?: number;
}

export async function getServerJobs(params: ServerJobsParams = {}): Promise<JobsListResponse> {
  'use cache';
  cacheTag('jobs');

  const url = new URL('/api/jobs', API_URL);
  if (params.q) url.searchParams.set('q', params.q);
  if (params.category) url.searchParams.set('category', params.category);
  if (params.jobType) url.searchParams.set('jobType', params.jobType);
  if (params.location) url.searchParams.set('location', params.location);
  if (params.remote) url.searchParams.set('remote', params.remote);
  if (params.page) url.searchParams.set('page', String(params.page));
  if (params.limit) url.searchParams.set('limit', String(params.limit));

  try {
    const res = await apiFetch(url.toString());
    if (!res.ok) {
      return {
        jobs: [],
        total: 0,
        pagination: { page: params.page ?? 1, limit: params.limit ?? 12, total: 0, totalPages: 1 },
      };
    }
    return (await res.json()) as JobsListResponse;
  } catch {
    return {
      jobs: [],
      total: 0,
      pagination: { page: params.page ?? 1, limit: params.limit ?? 12, total: 0, totalPages: 1 },
    };
  }
}

export async function getServerJobById(id: string): Promise<Job | null> {
  'use cache';
  cacheTag('jobs', `job-${id}`);

  try {
    const res = await apiFetch(`${API_URL}/api/jobs/${encodeURIComponent(id)}`);
    if (!res.ok) return null;
    const data = (await res.json()) as { job: Job };
    return data.job;
  } catch {
    return null;
  }
}

export async function getServerMyJobs(): Promise<{ jobs: Job[]; unauthorized: boolean }> {
  const token = await getBearerToken();
  if (!token) return { jobs: [], unauthorized: true };

  try {
    const res = await apiFetch(`${API_URL}/api/jobs/mine`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    if (res.status === 401) return { jobs: [], unauthorized: true };
    if (!res.ok) return { jobs: [], unauthorized: false };
    const data = (await res.json()) as { jobs: Job[] };
    return { jobs: data.jobs, unauthorized: false };
  } catch {
    return { jobs: [], unauthorized: false };
  }
}

export async function getServerSavedJobs(): Promise<{
  jobs: Job[];
  savedIds: string[];
  unauthorized: boolean;
}> {
  const token = await getBearerToken();
  if (!token) return { jobs: [], savedIds: [], unauthorized: true };

  try {
    const res = await apiFetch(`${API_URL}/api/saved-jobs`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    if (res.status === 401) return { jobs: [], savedIds: [], unauthorized: true };
    if (!res.ok) return { jobs: [], savedIds: [], unauthorized: false };
    const data = (await res.json()) as { jobs: Job[]; savedIds: string[] };
    return { jobs: data.jobs, savedIds: data.savedIds, unauthorized: false };
  } catch {
    return { jobs: [], savedIds: [], unauthorized: false };
  }
}
