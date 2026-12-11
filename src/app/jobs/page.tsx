import { Suspense } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { JobCard } from '@/components/jobs/JobCard';
import { JobFilters } from '@/components/jobs/JobFilters';
import { getServerJobs } from '@/lib/server-api';

interface JobsPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    jobType?: string;
    location?: string;
    remote?: string;
    page?: string;
  }>;
}

async function JobsResults({ searchParams }: JobsPageProps) {
  const resolved = await searchParams;
  const page = Math.max(1, Number.parseInt(resolved.page ?? '1', 10) || 1);
  const limit = 12;

  const { jobs, total, pagination } = await getServerJobs({
    q: resolved.q,
    category: resolved.category,
    jobType: resolved.jobType,
    location: resolved.location,
    remote: resolved.remote,
    page,
    limit,
  });

  function buildPageHref(targetPage: number): string {
    const params = new URLSearchParams();
    if (resolved.q) params.set('q', resolved.q);
    if (resolved.category) params.set('category', resolved.category);
    if (resolved.jobType) params.set('jobType', resolved.jobType);
    if (resolved.location) params.set('location', resolved.location);
    if (resolved.remote) params.set('remote', resolved.remote);
    if (targetPage > 1) params.set('page', String(targetPage));
    const qs = params.toString();
    return qs ? `/jobs?${qs}` : '/jobs';
  }

  return (
    <>
      <div className="mt-7 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <h1 className="text-xl font-semibold tracking-tight text-[#09090b]">
          Showing {total} developer {total === 1 ? 'role' : 'roles'}
        </h1>
        <p className="font-mono text-xs text-[#52525b]">Sorted by: Most recent</p>
      </div>

      {jobs.length === 0 ? (
        <div className="mt-6 rounded-xl border border-[#e4e4e7] bg-white p-12 text-center">
          <p className="text-sm font-semibold text-[#09090b]">No matching roles found</p>
          <p className="mt-1 text-xs text-[#52525b]">
            Try broadening your search query or resetting active filters.
          </p>
          <Link
            href="/jobs"
            className="mt-5 inline-flex rounded-full bg-[#09090b] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#27272a]"
          >
            Reset filters
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}

      {pagination.totalPages > 1 && (
        <nav
          aria-label="Jobs pagination"
          className="mt-10 flex items-center justify-between border-t border-[#e4e4e7] pt-6"
        >
          <p className="font-mono text-xs text-[#52525b]">
            Page {pagination.page} of {pagination.totalPages}
          </p>
          <div className="flex items-center gap-2">
            {pagination.page > 1 ? (
              <Link
                href={buildPageHref(pagination.page - 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#e4e4e7] bg-white px-3 py-1.5 text-xs font-medium text-[#09090b] transition-colors hover:bg-[#f4f4f5]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Previous
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-lg border border-[#e4e4e7] bg-[#f4f4f5] px-3 py-1.5 text-xs font-medium text-[#a1a1aa]">
                <ChevronLeft className="h-3.5 w-3.5" />
                Previous
              </span>
            )}

            {pagination.page < pagination.totalPages ? (
              <Link
                href={buildPageHref(pagination.page + 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#e4e4e7] bg-white px-3 py-1.5 text-xs font-medium text-[#09090b] transition-colors hover:bg-[#f4f4f5]"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-lg border border-[#e4e4e7] bg-[#f4f4f5] px-3 py-1.5 text-xs font-medium text-[#a1a1aa]">
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            )}
          </div>
        </nav>
      )}
    </>
  );
}

export default function JobsPage({ searchParams }: JobsPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Suspense fallback={<div className="h-16 animate-pulse rounded-xl border border-[#e4e4e7] bg-white" />}>
        <JobFilters />
      </Suspense>

      <Suspense
        fallback={
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-48 animate-pulse rounded-xl border border-[#e4e4e7] bg-white" />
            ))}
          </div>
        }
      >
        <JobsResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
