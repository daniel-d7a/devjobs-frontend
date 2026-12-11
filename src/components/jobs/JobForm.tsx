'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Form, Formik } from 'formik';
import { toast } from 'sonner';
import { createJobAction, updateJobAction } from '@/app/actions';
import {
  FormCheckbox,
  FormInput,
  FormSelect,
  FormTextarea,
} from '@/components/ui/FormFields';
import { CATEGORY_LABELS, EXPERIENCE_LABELS, JOB_TYPE_LABELS } from '@/lib/format';
import { jobFormSchema } from '@/lib/validation';
import type { ExperienceLevel, Job, JobCategory, JobFormInput, JobType } from '@/types';

interface JobFormProps {
  mode: 'create' | 'edit';
  initialJob?: Job;
}

const categoryOptions = (Object.entries(CATEGORY_LABELS) as [JobCategory, string][]).map(
  ([value, label]) => ({ value, label })
);
const jobTypeOptions = (Object.entries(JOB_TYPE_LABELS) as [JobType, string][]).map(
  ([value, label]) => ({ value, label })
);
const experienceOptions = (Object.entries(EXPERIENCE_LABELS) as [ExperienceLevel, string][]).map(
  ([value, label]) => ({ value, label })
);
const currencyOptions = [
  { value: 'USD', label: 'USD' },
  { value: 'EUR', label: 'EUR' },
  { value: 'GBP', label: 'GBP' },
];

export function JobForm({ mode, initialJob }: JobFormProps) {
  const router = useRouter();

  const initialValues = {
    title: initialJob?.title ?? '',
    companyName: initialJob?.company.name ?? '',
    companyWebsite: initialJob?.company.website ?? '',
    companyLogo: initialJob?.company.logo ?? '',
    location: initialJob?.location ?? '',
    isRemote: initialJob?.isRemote ?? false,
    category: (initialJob?.category ?? 'frontend') as JobCategory,
    jobType: (initialJob?.jobType ?? 'full-time') as JobType,
    experienceLevel: (initialJob?.experienceLevel ?? 'mid') as ExperienceLevel,
    salaryMin: initialJob?.salaryMin != null ? String(initialJob.salaryMin) : '',
    salaryMax: initialJob?.salaryMax != null ? String(initialJob.salaryMax) : '',
    currency: initialJob?.currency ?? 'USD',
    description: initialJob?.description ?? '',
    requirementsText: initialJob?.requirements.join('\n') ?? '',
    tagsText: initialJob?.tags.join(', ') ?? '',
    applyUrl: initialJob?.applyUrl ?? '',
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="rounded-xl border border-[#e4e4e7] bg-white p-6 sm:p-8">
        <div className="border-b border-[#e4e4e7] pb-5">
          <h1 className="text-2xl font-bold tracking-tight text-[#09090b]">
            {mode === 'create' ? 'Publish a Developer Role' : 'Edit Developer Role'}
          </h1>
          <p className="mt-1 text-xs text-[#52525b]">
            Listings go live immediately and include transparent salary indexing.
          </p>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={jobFormSchema}
          onSubmit={async (values, { setSubmitting }) => {
            const payload: JobFormInput = {
              title: values.title.trim(),
              companyName: values.companyName.trim(),
              companyWebsite: values.companyWebsite.trim() || null,
              companyLogo: values.companyLogo.trim() || null,
              location: values.location.trim(),
              isRemote: values.isRemote,
              category: values.category,
              jobType: values.jobType,
              experienceLevel: values.experienceLevel,
              salaryMin: values.salaryMin ? Number.parseInt(values.salaryMin, 10) : null,
              salaryMax: values.salaryMax ? Number.parseInt(values.salaryMax, 10) : null,
              currency: values.currency.trim().toUpperCase(),
              description: values.description.trim(),
              requirements: values.requirementsText
                .split('\n')
                .map((l) => l.trim())
                .filter(Boolean),
              tags: values.tagsText
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean),
              applyUrl: values.applyUrl.trim(),
            };

            try {
              if (mode === 'create') {
                const result = await createJobAction(payload);
                if (!result.ok) {
                  toast.error(result.error);
                  if (result.unauthorized) router.push('/login?next=/post-job');
                  return;
                }
                toast.success('Job posted!');
                router.push(`/jobs/${result.data.job.id}`);
                router.refresh();
              } else if (initialJob) {
                const result = await updateJobAction(initialJob.id, payload);
                if (!result.ok) {
                  toast.error(result.error);
                  if (result.unauthorized) {
                    router.push(
                      `/login?next=${encodeURIComponent(`/dashboard/edit/${initialJob.id}`)}`
                    );
                  }
                  return;
                }
                toast.success('Job updated!');
                router.push('/dashboard');
                router.refresh();
              }
            } catch {
              toast.error('Failed to save job');
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="mt-6 space-y-5" noValidate>
              <FormInput
                name="title"
                label="Job Title"
                placeholder="e.g. Senior Frontend Engineer"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormInput
                  name="companyName"
                  label="Company Name"
                  placeholder="e.g. Linear"
                />
                <FormInput
                  name="companyWebsite"
                  label="Company Website (optional)"
                  type="url"
                  placeholder="https://linear.app"
                />
              </div>

              <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <FormInput
                    name="location"
                    label="Location"
                    placeholder="e.g. Cairo, Egypt or Remote"
                  />
                </div>
                <FormCheckbox name="isRemote" label="Remote friendly" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <FormSelect name="category" label="Category" options={categoryOptions} />
                <FormSelect name="jobType" label="Job Type" options={jobTypeOptions} />
                <FormSelect
                  name="experienceLevel"
                  label="Experience Level"
                  options={experienceOptions}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <FormInput
                  name="salaryMin"
                  label="Min Salary"
                  type="number"
                  placeholder="160000"
                  mono
                />
                <FormInput
                  name="salaryMax"
                  label="Max Salary"
                  type="number"
                  placeholder="210000"
                  mono
                />
                <FormSelect name="currency" label="Currency" options={currencyOptions} />
              </div>

              <FormTextarea
                name="description"
                label="Role Description"
                rows={4}
                placeholder="Describe the team, technical challenges, and what the engineer will build..."
              />

              <FormTextarea
                name="requirementsText"
                label="Requirements (one per line)"
                rows={4}
                placeholder={
                  '5+ years with React and TypeScript\nExperience with Next.js App Router\nStrong product and design sensibility'
                }
              />

              <FormInput
                name="tagsText"
                label="Tech Tags (comma-separated, 1–8)"
                placeholder="React, TypeScript, Next.js"
                mono
              />

              <FormInput
                name="applyUrl"
                label="Application URL"
                type="url"
                placeholder="https://linear.app/careers/senior-frontend"
              />

              <div className="flex items-center justify-end gap-3 border-t border-[#e4e4e7] pt-5">
                <Link
                  href="/dashboard"
                  className="rounded-lg border border-[#e4e4e7] bg-white px-4 py-2 text-xs font-semibold text-[#09090b] transition-colors hover:bg-[#f4f4f5]"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-lg bg-[#09090b] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#27272a] disabled:opacity-60"
                >
                  {isSubmitting
                    ? 'Saving...'
                    : mode === 'create'
                      ? 'Publish Job'
                      : 'Save Changes'}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
