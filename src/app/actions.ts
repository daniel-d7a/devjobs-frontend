'use server';

import { updateTag } from 'next/cache';
import { cookies } from 'next/headers';
import { API_URL, AUTH_COOKIE_NAME, apiFetch } from '@/lib/env';
import type { ApiErrorPayload, AuthUser, Job, JobFormInput } from '@/types';

const TOKEN_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; unauthorized?: boolean };

async function setAuthCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: TOKEN_MAX_AGE,
  });
}

async function clearAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE_NAME);
}

async function safeFetchJson<T>(
  path: string,
  init: RequestInit,
  fallbackError: string
): Promise<{ ok: true; status: number; data: T } | { ok: false; status: number; error: string }> {
  let res: Response;
  try {
    res = await apiFetch(`${API_URL}${path}`, {
      ...init,
      cache: 'no-store',
    });
  } catch {
    return {
      ok: false,
      status: 0,
      error: 'Unable to reach the API server. Please try again.',
    };
  }

  if (!res.ok) {
    let message = fallbackError;
    try {
      const payload = (await res.json()) as ApiErrorPayload;
      if (payload.error) message = payload.error;
    } catch {
      // Ignore non-JSON error body
    }
    return { ok: false, status: res.status, error: message };
  }

  try {
    const data = (await res.json()) as T;
    return { ok: true, status: res.status, data };
  } catch {
    return { ok: false, status: res.status, error: 'Invalid response from server.' };
  }
}

async function authedFetch<T>(path: string, init: RequestInit = {}): Promise<ActionResult<T>> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (!token) {
    return { ok: false, error: 'Authentication required', unauthorized: true };
  }

  const result = await safeFetchJson<T>(
    path,
    {
      ...init,
      headers: {
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        Authorization: `Bearer ${token}`,
        ...init.headers,
      },
    },
    'Request failed'
  );

  if (!result.ok) {
    if (result.status === 401) {
      await clearAuthCookie();
      return { ok: false, error: 'Session expired. Please sign in again.', unauthorized: true };
    }
    return { ok: false, error: result.error };
  }

  return { ok: true, data: result.data };
}

export async function loginAction(input: {
  email: string;
  password: string;
}): Promise<ActionResult<{ user: AuthUser }>> {
  const result = await safeFetchJson<{ user: AuthUser; token: string }>(
    '/api/auth/login',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    },
    'Invalid email or password'
  );

  if (!result.ok) {
    return { ok: false, error: result.error };
  }

  await setAuthCookie(result.data.token);
  return { ok: true, data: { user: result.data.user } };
}

export async function registerAction(input: {
  name: string;
  email: string;
  password: string;
}): Promise<ActionResult<{ user: AuthUser }>> {
  const result = await safeFetchJson<{ user: AuthUser; token: string }>(
    '/api/auth/register',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    },
    'Could not create account'
  );

  if (!result.ok) {
    return { ok: false, error: result.error };
  }

  await setAuthCookie(result.data.token);
  return { ok: true, data: { user: result.data.user } };
}

export async function logoutAction(): Promise<{ ok: true }> {
  await clearAuthCookie();
  return { ok: true };
}

export async function createJobAction(input: JobFormInput): Promise<ActionResult<{ job: Job }>> {
  const result = await authedFetch<{ job: Job }>('/api/jobs', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  if (result.ok) {
    updateTag('jobs');
  }
  return result;
}

export async function updateJobAction(
  id: string,
  input: JobFormInput
): Promise<ActionResult<{ job: Job }>> {
  const result = await authedFetch<{ job: Job }>(`/api/jobs/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  });
  if (result.ok) {
    updateTag('jobs');
    updateTag(`job-${id}`);
  }
  return result;
}

export async function deleteJobAction(
  id: string
): Promise<ActionResult<{ success: true; id: string }>> {
  const result = await authedFetch<{ success: true; id: string }>(
    `/api/jobs/${encodeURIComponent(id)}`,
    { method: 'DELETE' }
  );
  if (result.ok) {
    updateTag('jobs');
    updateTag(`job-${id}`);
  }
  return result;
}

export async function toggleSaveJobAction(
  jobId: string,
  currentlySaved: boolean
): Promise<ActionResult<{ saved: boolean; jobId: string }>> {
  return authedFetch<{ saved: boolean; jobId: string }>(
    `/api/saved-jobs/${encodeURIComponent(jobId)}`,
    { method: currentlySaved ? 'DELETE' : 'POST' }
  );
}
