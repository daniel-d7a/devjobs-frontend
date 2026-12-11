import { format, formatDistanceToNowStrict, parseISO } from 'date-fns';
import type { ExperienceLevel, JobCategory, JobType } from '@/types';

const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
};

function getCurrencyPrefix(currency: string): string {
  return CURRENCY_SYMBOLS[currency.toUpperCase()] ?? `${currency.toUpperCase()} `;
}

export function formatSalaryCompact(
  min?: number | null,
  max?: number | null,
  currency = 'USD'
): string | null {
  if (min == null && max == null) return null;
  const prefix = getCurrencyPrefix(currency);
  const fmt = (val: number) => (val >= 1000 ? `${Math.round(val / 1000)}k` : String(val));

  if (min != null && max != null) return `${prefix}${fmt(min)}–${prefix}${fmt(max)}`;
  if (min != null) return `From ${prefix}${fmt(min)}`;
  return `Up to ${prefix}${fmt(max!)}`;
}

export function formatSalaryFull(
  min?: number | null,
  max?: number | null,
  currency = 'USD'
): string | null {
  if (min == null && max == null) return null;
  const prefix = getCurrencyPrefix(currency);
  const fmt = (val: number) => val.toLocaleString('en-US');

  if (min != null && max != null) return `${prefix}${fmt(min)} – ${prefix}${fmt(max)}`;
  if (min != null) return `From ${prefix}${fmt(min)}`;
  return `Up to ${prefix}${fmt(max!)}`;
}

export function formatRelativeTime(isoDate: string): string {
  return formatDistanceToNowStrict(parseISO(isoDate), { addSuffix: true });
}

export function formatShortDate(isoDate: string): string {
  return format(parseISO(isoDate), 'MMM dd, yyyy');
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DJ';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ''}${parts[1]![0] ?? ''}`.toUpperCase();
}

export const CATEGORY_LABELS: Record<JobCategory, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  fullstack: 'Fullstack',
  mobile: 'Mobile',
  devops: 'DevOps',
  'ai-ml': 'AI/ML',
};

export const JOB_TYPE_LABELS: Record<JobType, string> = {
  'full-time': 'Full-time',
  'part-time': 'Part-time',
  contract: 'Contract',
  internship: 'Internship',
};

export const EXPERIENCE_LABELS: Record<ExperienceLevel, string> = {
  junior: 'Junior',
  mid: 'Mid-level',
  senior: 'Senior Level',
  lead: 'Lead',
};
