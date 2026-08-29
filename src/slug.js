// Turn a title into a URL slug.
export function slugify(title, { maxLength } = {}) {
  const slug = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  if (maxLength === undefined) return slug;
  return slug.slice(0, Math.max(0, maxLength)).replace(/-+$/g, '');
}
