// Turn a title into a URL slug.
export function slugify(title, { lowercase = true } = {}) {
  return (lowercase ? title.toLowerCase() : title)
    .trim()
    .replace(lowercase ? /[^a-z0-9]+/g : /[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
