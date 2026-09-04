// Turn a title into a URL slug.
export function slugify(title, { separator = '-' } = {}) {
  if (typeof separator !== 'string' || separator.length === 0) {
    throw new TypeError('separator must be a non-empty string');
  }
  const escaped = separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, escaped)
    .replace(new RegExp(`^${escaped}+|${escaped}+$`, 'g'), '');
}
