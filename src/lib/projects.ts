type Sortable = { data: { order: number; title: string; draft?: boolean } };

export const isPublished = (entry: Sortable): boolean => !entry.data.draft;

/** Lowest `order` first; ties break alphabetically by title. */
export function sortProjects<T extends Sortable>(entries: T[]): T[] {
  return [...entries].sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}
