/* Case studies from the dashboard. Shared by the ProFun site and the Academy site,
   so a change to a ProFun case study shows on both. */
import { rowImage, nestedImage, fill, type Row } from '../../shared/cms'
import { CASE_STUDIES } from './data'
import { CASE_DETAIL, type CaseDetail } from './content'

const paras = (t: unknown) => String(t ?? '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)

export function applyCaseStudies(rows: Row[] | undefined) {
  if (!rows?.length) return
  fill(CASE_STUDIES, rows, r => [r.name, (r.services ?? []) as string[], nestedImage(r.logo, r.legacyLogo, 600)] as [string, string[], string])
  for (const k of Object.keys(CASE_DETAIL)) delete CASE_DETAIL[k]
  for (const r of rows) {
    if (!r.slug) continue
    CASE_DETAIL[r.name] = {
      slug: r.slug, location: r.location ?? '', image: rowImage(r, 1800), body: paras(r.body),
      ...(r.headline ? { headline: r.headline } : {}), ...(r.client ? { client: r.client } : {}),
      ...(r.scope?.length ? { scope: r.scope as string[] } : {}), ...(r.academyNote ? { academy: r.academyNote } : {}),
    }
  }
}

/* A case study by its page address, for the Academy's project cards */
export const caseBySlug = (slug?: string): (CaseDetail & { name: string }) | undefined => {
  if (!slug) return
  const hit = Object.entries(CASE_DETAIL).find(([, d]) => d.slug === slug)
  return hit && { name: hit[0], ...hit[1] }
}
