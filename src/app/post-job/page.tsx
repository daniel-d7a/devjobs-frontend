import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { JobForm } from '@/components/jobs/JobForm';
import { getServerSession } from '@/lib/server-api';

async function PostJobGate() {
  const { user } = await getServerSession();
  if (!user) {
    redirect('/login?next=/post-job');
  }

  return <JobForm mode="create" />;
}

export default function PostJobPage() {
  return (
    <Suspense fallback={<div className="mx-auto my-10 h-96 max-w-2xl animate-pulse rounded-xl border border-[#e4e4e7] bg-white" />}>
      <PostJobGate />
    </Suspense>
  );
}
