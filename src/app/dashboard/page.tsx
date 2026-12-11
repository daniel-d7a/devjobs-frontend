import { Suspense } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { DashboardJobsTable } from '@/components/jobs/DashboardJobsTable';
import { getServerMyJobs, getServerSession } from '@/lib/server-api';

async function DashboardContent() {
  const { user } = await getServerSession();
  if (!user) {
    redirect('/login?next=/dashboard');
  }

  const { jobs, unauthorized } = await getServerMyJobs();
  if (unauthorized) {
    redirect('/login?next=/dashboard');
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-[#09090b]">
            My Posted Jobs
          </h1>
          <span className="rounded-full border border-[#e4e4e7] bg-white px-2.5 py-0.5 font-mono text-xs font-medium text-[#52525b]">
            {jobs.length}
          </span>
        </div>

        <Link
          href="/post-job"
          className="rounded-full bg-[#09090b] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#27272a]"
        >
          Post a Job
        </Link>
      </div>

      <DashboardJobsTable jobs={jobs} />
    </>
  );
}

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Suspense fallback={<div className="h-64 animate-pulse rounded-xl border border-[#e4e4e7] bg-white" />}>
        <DashboardContent />
      </Suspense>
    </div>
  );
}
