import { Suspense } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { JobCard } from '@/components/jobs/JobCard';
import { getServerSavedJobs, getServerSession } from '@/lib/server-api';

async function SavedJobsContent() {
  const { user } = await getServerSession();
  if (!user) {
    redirect('/login?next=/saved');
  }

  const { jobs, unauthorized } = await getServerSavedJobs();
  if (unauthorized) {
    redirect('/login?next=/saved');
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold tracking-tight text-[#09090b]">
        Saved Jobs ({jobs.length})
      </h1>

      {jobs.length === 0 ? (
        <div className="mt-6 rounded-xl border border-[#e4e4e7] bg-white p-12 text-center">
          <p className="text-sm font-semibold text-[#09090b]">No saved jobs yet</p>
          <p className="mt-1 text-xs text-[#52525b]">
            Bookmark roles while browsing to keep track of them in your account.
          </p>
          <Link
            href="/jobs"
            className="mt-5 inline-flex rounded-full bg-[#09090b] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#27272a]"
          >
            Browse Jobs
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SavedJobsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="h-8 w-44 animate-pulse rounded bg-[#e4e4e7]" />
        </div>
      }
    >
      <SavedJobsContent />
    </Suspense>
  );
}
