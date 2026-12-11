'use client';

import { useEffect, useState } from 'react';
import { formatRelativeTime, formatShortDate } from '@/lib/format';

export function RelativeTime({ isoDate }: { isoDate: string }) {
  const [label, setLabel] = useState(() => formatShortDate(isoDate));

  useEffect(() => {
    setLabel(formatRelativeTime(isoDate));
  }, [isoDate]);

  return <span>{label}</span>;
}
