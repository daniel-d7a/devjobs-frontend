import { Suspense } from 'react';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { JobForm } from '@/components/jobs/JobForm';
import { getServerJobById, getServerSession } from '@/lib/server-api';

interface EditJobPageProps {
  params: Promise<{ id: string }>;
}

async function EditJobGate({ params }: EditJobPageProps) {
  const { id } = await params;
  const { user } = await getServerSession();
  if (!user) {
    redirect(`/login?next=${encodeURIComponent(`/dashboard/edit/${id}`)}`);
  }

  const job = await getServerJobById(id);
  if (!job) {
    notFound();
  }

  if (job.userId !== user.id) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-24 text-center">
        <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#dc2626]">
          403 — Forbidden
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-[#09090b]">
          You cannot edit this listing
        </h1>
        <p className="mt-2 text-sm text-[#52525b]">
          Only the account that created this job can modify it.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 rounded-full bg-[#09090b] px-5 py-2.5 text-sm font-medium text-white"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return <JobForm mode="edit" initialJob={job} />;
}

export default function EditJobPage({ params }: EditJobPageProps) {
  return (
    <Suspense fallback={<div className="mx-auto my-10 h-96 max-w-2xl animate-pulse rounded-xl border border-[#e4e4e7] bg-white" />}>
      <EditJobGate params={params} />
    </Suspense>
  );
}
