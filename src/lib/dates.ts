const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2018-05' -> 'May 2018', '2025' -> '2025', 'present' -> 'Present'. */
export function formatPartialDate(value: string): string {
  if (value === 'present') return 'Present';
  const m = /^(\d{4})(?:-(\d{2}))?$/.exec(value);
  if (!m) return value;
  const [, year, month] = m;
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}

export const formatRange = (start: string, end: string): string =>
  `${formatPartialDate(start)} – ${formatPartialDate(end)}`;
