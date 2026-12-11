'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { deleteJobAction } from '@/app/actions';
import { CATEGORY_LABELS, formatShortDate, JOB_TYPE_LABELS } from '@/lib/format';
import type { Job } from '@/types';

interface DashboardJobsTableProps {
  jobs: Job[];
}

export function DashboardJobsTable({ jobs }: DashboardJobsTableProps) {
  const router = useRouter();
  const [jobToDelete, setJobToDelete] = useState<Job | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function handleConfirmDelete() {
    if (!jobToDelete) return;
    setDeleting(true);
    try {
      const result = await deleteJobAction(jobToDelete.id);
      if (!result.ok) {
        toast.error(result.error);
        if (result.unauthorized) router.push('/login?next=/dashboard');
        return;
      }
      toast.success('Job listing deleted');
      setJobToDelete(null);
      router.refresh();
    } catch {
      toast.error('Failed to delete job');
    } finally {
      setDeleting(false);
    }
  }

  if (jobs.length === 0) {
    return (
      <div className="mt-6 rounded-xl border border-[#e4e4e7] bg-white p-12 text-center">
        <p className="text-sm font-semibold text-[#09090b]">No posted jobs yet</p>
        <p className="mt-1 text-xs text-[#52525b]">
          Publish your first developer role to reach engineering candidates.
        </p>
        <Link
          href="/post-job"
          className="mt-5 inline-flex rounded-full bg-[#09090b] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#27272a]"
        >
          Post a Job
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="mt-6 hidden overflow-hidden rounded-xl border border-[#e4e4e7] bg-white md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#e4e4e7] bg-[#fafaf9] text-xs font-medium text-[#52525b]">
            <tr>
              <th className="px-5 py-3.5">Job Title &amp; Company</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Job Type</th>
              <th className="px-5 py-3.5">Posted Date</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e4e4e7]">
            {jobs.map((job) => (
              <tr key={job.id} className="transition-colors hover:bg-[#fafaf9]">
                <td className="px-5 py-4">
                  <Link
                    href={`/jobs/${job.id}`}
                    className="font-semibold text-[#09090b] hover:text-[#2563eb]"
                  >
                    {job.title}
                  </Link>
                  <p className="text-xs text-[#52525b]">{job.company.name}</p>
                </td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#f4f4f5] px-2.5 py-0.5 text-xs font-medium text-[#52525b]">
                    {CATEGORY_LABELS[job.category]}
                  </span>
                </td>
                <td className="px-5 py-4 text-xs text-[#52525b]">
                  {JOB_TYPE_LABELS[job.jobType]}
                </td>
                <td className="px-5 py-4 font-mono text-xs text-[#52525b]">
                  {formatShortDate(job.createdAt)}
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1.5">
                    <Link
                      href={`/jobs/${job.id}`}
                      title="View listing"
                      aria-label={`View ${job.title}`}
                      className="rounded-md p-1.5 text-[#52525b] transition-colors hover:bg-[#f4f4f5] hover:text-[#09090b]"
                    >
                      <Eye className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/dashboard/edit/${job.id}`}
                      title="Edit listing"
                      aria-label={`Edit ${job.title}`}
                      className="rounded-md p-1.5 text-[#52525b] transition-colors hover:bg-[#f4f4f5] hover:text-[#09090b]"
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setJobToDelete(job)}
                      title="Delete listing"
                      aria-label={`Delete ${job.title}`}
                      className="rounded-md p-1.5 text-[#dc2626] transition-colors hover:bg-[#ffedea]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="mt-6 space-y-3 md:hidden">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="rounded-xl border border-[#e4e4e7] bg-white p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <Link
                  href={`/jobs/${job.id}`}
                  className="text-sm font-semibold text-[#09090b]"
                >
                  {job.title}
                </Link>
                <p className="text-xs text-[#52525b]">{job.company.name}</p>
              </div>
              <span className="rounded-full bg-[#f4f4f5] px-2.5 py-0.5 text-[11px] font-medium text-[#52525b]">
                {CATEGORY_LABELS[job.category]}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#e4e4e7] pt-3">
              <span className="font-mono text-xs text-[#52525b]">
                {formatShortDate(job.createdAt)}
              </span>
              <div className="flex items-center gap-2">
                <Link
                  href={`/jobs/${job.id}`}
                  className="rounded-md border border-[#e4e4e7] px-2.5 py-1 text-xs font-medium text-[#09090b]"
                >
                  View
                </Link>
                <Link
                  href={`/dashboard/edit/${job.id}`}
                  className="rounded-md border border-[#e4e4e7] px-2.5 py-1 text-xs font-medium text-[#09090b]"
                >
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => setJobToDelete(job)}
                  className="rounded-md bg-[#ffedea] px-2.5 py-1 text-xs font-medium text-[#dc2626]"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Dialog */}
      {jobToDelete && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-[#e4e4e7] bg-white p-6 shadow-lg">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ffedea] text-[#dc2626]">
                <Trash2 className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-[#09090b]">
                  Delete this job listing?
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#52525b]">
                  This will permanently remove &ldquo;{jobToDelete.title}&rdquo; from the public
                  directory.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-[#e4e4e7] pt-4">
              <button
                type="button"
                onClick={() => setJobToDelete(null)}
                disabled={deleting}
                className="rounded-lg border border-[#e4e4e7] bg-white px-4 py-2 text-xs font-semibold text-[#09090b] transition-colors hover:bg-[#f4f4f5]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={deleting}
                className="rounded-lg bg-[#dc2626] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#b91c1c] disabled:opacity-60"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
