// Lists the images already copied into profun/public/wp, for the site to use instead of profun.com
import { readdirSync, statSync, writeFileSync, existsSync } from 'node:fs'
import { join, relative } from 'node:path'
const root = 'profun/public/wp'
const out = []
const walk = d => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : out.push(relative(root, p).split('\\').join('/')) } }
if (existsSync(root)) walk(root)
writeFileSync('profun/src/wp-manifest.json', JSON.stringify(out.sort()))
console.log(`wp-manifest: ${out.length} local images`)
