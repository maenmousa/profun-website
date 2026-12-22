/*
  Runs at the end of build.sh. For every page of both sites it writes a page file with its own
  title, description, share image and address (e.g. dist/profun/about.html, served at /profun/about),
  so Google, LinkedIn and WhatsApp each see the right page. Dashboard values win over the built-in text.
  Run with: node --experimental-strip-types scripts/seo.mjs
*/
import fs from 'node:fs'
import path from 'node:path'

const host = process.env.SITE_HOST || process.env.VERCEL_PROJECT_PRODUCTION_URL || 'profun-main-website.vercel.app'
const base = `https://${host}`
const API = 'https://hxe3wh04.apicdn.sanity.io/v2025-01-01/data/query/production?query='

const { COPY: PF } = await import('../profun/src/copy.ts')
const { COPY: AC } = await import('../academy/src/copy.ts')

const Q = `{
  "pages": *[_id in ["site_picker"] || _id match "pf_*" || _id match "ac_*"]{_id, seo_title, seo_description, seo_image},
  "cases": *[_type == "pfCaseStudy" && defined(slug) && archived != true]{name, slug, headline, location, body, legacyImage, image}
}`
let cms = { pages: [], cases: [] }
try {
  const res = await fetch(API + encodeURIComponent(Q), { signal: AbortSignal.timeout(10000) })
  cms = (await res.json()).result ?? cms
} catch {
  console.log('seo: dashboard not reachable, using built-in values')
}
const page = id => cms.pages.find(p => p._id === id) ?? {}

const sanityImg = img => {
  const m = /^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/.exec(img?.asset?._ref ?? '')
  return m ? `https://cdn.sanity.io/images/hxe3wh04/production/${m[1]}-${m[2]}.${m[3]}?w=1200&h=630&fit=crop&auto=format` : null
}
// A built-in image path ('./x.jpg' or an old profun.com address) as a full link on this site
const localImg = (src, site) => {
  if (!src) return null
  const wp = /^https?:\/\/(?:www\.)?profun\.com\/wp-content\/uploads\/(.+)$/.exec(src)
  if (wp) return fs.existsSync(`profun/public/wp/${wp[1]}`) ? `${base}/profun/wp/${wp[1]}` : src
  if (/^https?:/.test(src)) return src
  if (/^20\d\d\//.test(src)) return fs.existsSync(`profun/public/wp/${src}`) ? `${base}/profun/wp/${src}` : `https://profun.com/wp-content/uploads/${src}`
  return `${base}/${site}/${src.replace(/^\.\//, '')}`
}
const firstImage = copy => Object.entries(copy ?? {}).find(([k, v]) => /_image\d*$/.test(k) && typeof v === 'string' && /\.(jpe?g|png|webp)$/.test(v))?.[1]

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const setTag = (html, attr, name, content) => {
  const re = new RegExp(`<meta[^>]*${attr}="${name}"[^>]*>`, 'i')
  const tag = `<meta ${attr}="${name}" content="${esc(content)}">`
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `  ${tag}\n  </head>`)
}
const setCanonical = (html, url) => {
  const tag = `<link rel="canonical" href="${esc(url)}">`
  return /<link rel="canonical"[^>]*>/.test(html) ? html.replace(/<link rel="canonical"[^>]*>/, tag) : html.replace('</head>', `  ${tag}\n  </head>`)
}
const meta = (html, { title, desc, image, url }) => {
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
  html = setTag(html, 'name', 'description', desc)
  html = setTag(html, 'property', 'og:title', title)
  html = setTag(html, 'property', 'og:description', desc)
  html = setTag(html, 'property', 'og:image', image)
  html = setTag(html, 'property', 'og:url', url)
  html = setTag(html, 'property', 'og:type', 'website')
  html = setTag(html, 'name', 'twitter:card', 'summary_large_image')
  return setCanonical(html, url)
}

// Share image for pages that have no photo of their own in the copy
const FALLBACK = {
  profun: { home: './projects/ferrari-world-hero.jpg', sectors: './projects/the-edge-hero.jpg', services: './projects/quest-hero.jpg', work: './projects/mahanakhon-hero.jpg', team: './projects/makkah-royal-hero.jpg', news: './projects/amnh-rose-hero.jpg', contact: './projects/the-edge-hero.jpg' },
  academy: { home: './hero-academy-v5-poster.jpg', services: './learning-experiential-v2.jpg', projects: './qiddiya-entertainment-city-card.jpg', team: './about-academy-v2.jpg', news: './news-website-v4.jpg', contact: './academy-in-person.jpg' },
}
const ROUTES = {
  profun: { copy: PF, prefix: 'pf', pages: { '': 'home', about: 'about', sectors: 'sectors', services: 'services', work: 'work', team: 'team', news: 'news', contact: 'contact' } },
  academy: { copy: AC, prefix: 'ac', pages: { '': 'home', about: 'about', services: 'services', projects: 'projects', team: 'team', news: 'news', contact: 'contact' } },
}

const sitemap = [`${base}/`]
for (const [site, cfg] of Object.entries(ROUTES)) {
  const file = `dist/${site}/index.html`
  if (!fs.existsSync(file)) continue
  const shell = fs.readFileSync(file, 'utf8')
  const homeCopy = cfg.copy.home ?? {}
  for (const [route, key] of Object.entries(cfg.pages)) {
    const c = cfg.copy[key] ?? {}
    const d = page(`${cfg.prefix}_${key}`)
    const title = d.seo_title?.trim() || c.seo_title || homeCopy.seo_title || ''
    const desc = d.seo_description?.trim() || c.seo_description || homeCopy.seo_description || ''
    const image = sanityImg(d.seo_image) || localImg(c.seo_image || firstImage(c) || FALLBACK[site][key] || homeCopy.seo_image, site)
    const url = `${base}/${site}/${route}`
    const html = meta(shell, { title, desc, image, url })
    const out = route ? `dist/${site}/${route}.html` : file
    fs.writeFileSync(out, html)
    sitemap.push(url)
  }
  // One page file per ProFun case study
  if (site === 'profun') {
    let n = 0
    for (const cs of cms.cases) {
      const slug = cs.slug?.current ?? cs.slug
      if (!slug || !/^[a-z0-9-]+$/.test(slug)) continue
      const firstPara = String(cs.body ?? '').split(/\n\s*\n/)[0].trim()
      const desc = (cs.headline ? `${cs.headline} ` : '') + (firstPara.length > 200 ? firstPara.slice(0, 197).replace(/\s+\S*$/, '') + '…' : firstPara)
      const image = sanityImg(cs.image) || localImg(cs.legacyImage, 'profun') || `${base}/profun/projects/ferrari-world-hero.jpg`
      const url = `${base}/profun/work/${slug}`
      fs.mkdirSync('dist/profun/work', { recursive: true })
      fs.writeFileSync(`dist/profun/work/${slug}.html`, meta(shell, { title: `${cs.name} | ProFun Case Study`, desc, image, url }))
      sitemap.push(url)
      n++
    }
    console.log(`seo: ${n} case study pages`)
  }
  console.log(`seo: ${site} pages written`)
}

// Landing page
const picker = 'dist/index.html'
if (fs.existsSync(picker)) {
  const d = page('site_picker')
  fs.writeFileSync(picker, meta(fs.readFileSync(picker, 'utf8'), {
    title: d.seo_title?.trim() || 'ProFun | Choose your experience',
    desc: d.seo_description?.trim() || "ProFun, the world's trusted partner in attraction operations, and ProFun Academy, its training arm.",
    image: sanityImg(d.seo_image) || `${base}/profun-bg.jpg`,
    url: `${base}/`,
  }))
}
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map(u => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`)
console.log(`seo: sitemap with ${sitemap.length} pages`)
