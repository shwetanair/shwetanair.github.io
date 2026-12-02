type Role = { data: { start: string; end: string } };
type Achievement = { data: { title: string; date?: string } };

/** Newest start first; for equal starts, the current role first. */
export function sortExperience<T extends Role>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const byStart = b.data.start.localeCompare(a.data.start);
    if (byStart) return byStart;
    if (a.data.end === b.data.end) return 0;
    if (a.data.end === 'present') return -1;
    if (b.data.end === 'present') return 1;
    return b.data.end.localeCompare(a.data.end);
  });
}

/** Newest first; undated entries last, then by title. */
export function sortAchievements<T extends Achievement>(items: T[]): T[] {
  return [...items].sort(
    (a, b) =>
      (b.data.date ?? '').localeCompare(a.data.date ?? '') ||
      a.data.title.localeCompare(b.data.title),
  );
}
