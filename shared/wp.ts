/* Old profun.com (WordPress) image links, served from this site once they have been copied
   into profun/public/wp (see .github/workflows/mirror-images.yml). Anything not copied yet
   keeps loading from profun.com. */
const WP = /^https?:\/\/(?:www\.)?profun\.com\/wp-content\/uploads\//
let local: Set<string> = new Set()
let base = ''
export function setLocalWp(paths: string[], prefix: string) { local = new Set(paths); base = prefix }
export const wpLocal = (url: string) => {
  if (!url || !WP.test(url)) return url
  const p = url.replace(WP, '')
  return local.has(p) ? base + p : url
}
