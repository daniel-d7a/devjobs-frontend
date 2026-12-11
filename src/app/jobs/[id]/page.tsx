import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Briefcase,
  Calendar,
  ExternalLink,
  Layers,
  MapPin,
} from 'lucide-react';
import { OwnerEditLink } from '@/components/jobs/OwnerEditLink';
import { SaveJobButton } from '@/components/jobs/SaveJobButton';
import { RelativeTime } from '@/components/ui/RelativeTime';
import {
  EXPERIENCE_LABELS,
  formatSalaryFull,
  getInitials,
  JOB_TYPE_LABELS,
} from '@/lib/format';
import { getServerJobById, getServerJobs } from '@/lib/server-api';

interface JobDetailsPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const { jobs } = await getServerJobs({ page: 1, limit: 50 });
  return jobs.map((job) => ({ id: job.id }));
}

export async function generateMetadata({ params }: JobDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const job = await getServerJobById(id);
  if (!job) {
    return { title: 'Job Not Found | DevJobs' };
  }
  return {
    title: `${job.title} at ${job.company.name} | DevJobs`,
    description: job.description.slice(0, 155),
  };
}

export default async function JobDetailsPage({ params }: JobDetailsPageProps) {
  const { id } = await params;
  const job = await getServerJobById(id);

  if (!job) {
    notFound();
  }

  const salary = formatSalaryFull(job.salaryMin, job.salaryMax, job.currency);
  const initials = getInitials(job.company.name);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link
        href="/jobs"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525b] transition-colors hover:text-[#09090b]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to jobs
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Main Content */}
        <div className="lg:col-span-2">
          {/* Header Card */}
          <div className="rounded-xl border border-[#e4e4e7] bg-white p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#e4e4e7] bg-[#f4f4f5] text-sm font-semibold text-[#09090b]">
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-[#52525b]">{job.company.name}</span>
                  {job.company.website && (
                    <a
                      href={job.company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#2563eb] hover:underline"
                    >
                      Website
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#09090b] sm:text-[28px]">
                  {job.title}
                </h1>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#e4e4e7] pt-4 text-xs text-[#52525b]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#a1a1aa]" />
                {job.location}
                {job.isRemote ? ' (Remote)' : ''}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5 text-[#a1a1aa]" />
                {JOB_TYPE_LABELS[job.jobType]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-[#a1a1aa]" />
                {EXPERIENCE_LABELS[job.experienceLevel]}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Calendar className="h-3.5 w-3.5 text-[#a1a1aa]" />
                Posted <RelativeTime isoDate={job.createdAt} />
              </span>
            </div>
          </div>

          {/* About the Role */}
          <section className="mt-8">
            <h2 className="text-lg font-semibold text-[#09090b]">About the Role</h2>
            <div className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#52525b]">
              {job.description}
            </div>
          </section>

          {/* Requirements */}
          <section className="mt-8">
            <h2 className="text-lg font-semibold text-[#09090b]">Requirements</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#52525b]">
              {job.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#09090b]" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Tech Stack */}
          <section className="mt-8">
            <h2 className="text-lg font-semibold text-[#09090b]">Tech Stack</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#e4e4e7] bg-white px-3 py-1 font-mono text-xs font-medium text-[#09090b]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 rounded-xl border border-[#e4e4e7] bg-white p-6">
            <p className="text-xs font-medium text-[#52525b]">Annual Compensation</p>
            <p className="mt-1.5 font-mono text-xl font-bold text-[#09090b]">
              {salary ?? 'Competitive'}
            </p>
            <p className="mt-1 text-xs text-[#52525b]">
              {job.currency} · {JOB_TYPE_LABELS[job.jobType]}
            </p>

            <div className="mt-6 space-y-2.5">
              <a
                href={job.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563eb] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
              >
                Apply Now
                <ExternalLink className="h-4 w-4" />
              </a>

              <SaveJobButton jobId={job.id} variant="button" />
            </div>

            <OwnerEditLink jobId={job.id} jobUserId={job.userId} />
          </div>
        </aside>
      </div>
    </div>
  );
}
