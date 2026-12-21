/**
 * Only https demos can be embedded. Anything else (http, javascript:, data:) is refused
 * so a mistyped or hostile link never reaches an iframe.
 */
export function isEmbeddableDemo(url: string): boolean {
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}
