import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { formatSalaryCompact, getInitials } from '@/lib/format';
import { RelativeTime } from '@/components/ui/RelativeTime';
import type { Job } from '@/types';
import { SaveJobButton } from './SaveJobButton';

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  const salary = formatSalaryCompact(job.salaryMin, job.salaryMax, job.currency);
  const initials = getInitials(job.company.name);

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-[#e4e4e7] bg-white p-5 transition-colors hover:border-[#a1a1aa]">
      <div>
        {/* Header: Logo + Title/Company + Bookmark */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#e4e4e7] bg-[#f4f4f5] text-xs font-semibold text-[#09090b]">
              {initials}
            </div>
            <div className="min-w-0">
              <Link
                href={`/jobs/${job.id}`}
                prefetch={true}
                className="block truncate text-sm font-semibold text-[#09090b] transition-colors group-hover:text-[#2563eb]"
              >
                {job.title}
              </Link>
              <p className="truncate text-xs text-[#52525b]">{job.company.name}</p>
            </div>
          </div>
          <SaveJobButton jobId={job.id} variant="icon" />
        </div>

        {/* Location & Remote Pill */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#52525b]">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-[#a1a1aa]" />
            {job.location}
          </span>
          {job.isRemote && (
            <span className="rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-[11px] font-medium text-[#005320]">
              Remote
            </span>
          )}
        </div>
      </div>

      {/* Footer Box: Salary, Posted Ago, Tags */}
      <div className="mt-5 border-t border-[#e4e4e7] pt-3.5">
        <div className="flex items-center justify-between gap-2 font-mono text-xs">
          <span className="font-medium text-[#09090b]">
            {salary ?? 'Competitive'}
          </span>
          <span className="text-[#52525b]">
            <RelativeTime isoDate={job.createdAt} />
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {job.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[#f4f4f5] px-2 py-0.5 font-mono text-[11px] font-medium text-[#52525b]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
