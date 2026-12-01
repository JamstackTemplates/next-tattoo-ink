'use client';

import { useEffect, useState } from 'react';
import { NEUTRAL_HOURS_LABEL, openingLabel, type OpeningHours } from '../lib/hours';
import { site } from '../lib/site';

/** Neutral static output ("Studio hours below"); browser refreshes in site.timeZone every minute. */
export function OpenBadge({ hours }: { hours: readonly OpeningHours[] }) {
  const [label, setLabel] = useState(NEUTRAL_HOURS_LABEL);

  useEffect(() => {
    if (hours.length === 0) return;
    const update = () => setLabel(openingLabel(hours, site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  if (hours.length === 0) return null;

  return <span>{label}</span>;
}
