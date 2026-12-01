# Strategist Report — 2026-12-01

## Post Published

**Title:** Frozen Pipes and Winter Plumbing: A CSRA Rental Landlord's Guide
**Slug:** `frozen-pipes-winter-plumbing-csra-rental-property-landlord-guide`
**URL:** https://mcbride-pm.com/blog/frozen-pipes-winter-plumbing-csra-rental-property-landlord-guide/
**Date:** 2026-12-01
**Word count:** ~2,400
**Read time:** 10 min

---

## Topic Selection Rationale

**Cluster targeted:** `maintenance` (weakest cluster at 0.87 coverage, now updated to 0.88)
**Persona:** P2 — accidental landlord, managing remotely, first full winter with a tenant
**Persona gap filled:** All 9 prior maintenance posts used P3 (experienced multi-door owner). P2 was entirely absent from the cluster. This post opens with the accidental landlord 600 miles away seeing a CSRA freeze warning — directly filling that arc gap.

**Seasonality:** Timely. WRDW reported the CSRA's first frost/freeze of the 2026-2027 season on November 12, 2026. December and January are peak pipe-freeze risk months in the CSRA. The topic will drive search volume and read engagement through mid-February.

**BAH 2027 exclusion:** Still held per DoD release schedule. Historical December announcement date is ~Dec 11–13. No action on that topic today.

---

## Content Architecture

**Primary keyword:** frozen pipes rental property Georgia landlord
**Supporting keywords:** burst pipe rental property CSRA, winter plumbing maintenance rental Georgia, landlord plumbing responsibility Georgia, pipe freeze prevention rental Augusta GA

**Schema deployed:** BlogPosting + FAQPage + HowTo (7-step winterization procedure)

**Snippet box:** Answers "Is a Georgia landlord responsible for protecting rental property pipes from freezing?" with direct statute + Safe at Home Act citations. Optimized for featured snippet / AI answer extraction.

**Statute coverage:**
- O.C.G.A. § 44-7-13 (landlord repair duty) — external citation to justia.com
- O.C.G.A. § 44-7-14 (tort liability for failure to repair)
- Safe at Home Act, HB 404 — external citation to gaappleseed.org

**FAQ count:** 8 (FAQPage JSON-LD + inline HTML section)

**Comparison table:** Landlord vs. Tenant liability framework across 6 scenarios

**HowTo schema:** 7-step winterization checklist (crawl space survey → foam insulation → foundation vents → hose bibs → water heater → tenant written notice → water shutoff labeling)

---

## Link Audit

**Internal links (10):**
1. /blog/georgia-lease-agreement-clauses-csra-landlords-2026/ — winterization clause context
2. /services/ — PM context paragraph
3. /pdfs/McBride-PM_Pre-Rental-Property-Prep-Checklist.pdf — checklist CTA
4. /blog/annual-property-inspection-csra-rental-landlord-guide/ — fall inspection mention (×2)
5. /blog/renters-insurance-requirements-csra-landlords-georgia/ — tenant renters insurance
6. /contact/ — CTA block
7. /pdfs/McBride-PM_Operating-Expenses-Worksheet.pdf — cost modeling CTA
8. /pdfs/McBride-PM_CSRA-Landlord-Field-Guide.pdf — footer CTA
9. /blog/emergency-maintenance-csra-rental-property-owner-guide/ — response plan context
10. /owner-faqs/ — (implicit via /contact/ CTA)

**External citations (5):**
1. law.justia.com — O.C.G.A. § 44-7-13
2. gaappleseed.org/resource/hb404/ — HB 404 Safe at Home Act
3. wrdw.com — CSRA freeze warning, November 12, 2026
4. steadily.com/blog/burst-pipe-water-damage-landlord-insurance — landlord insurance coverage
5. oci.georgia.gov — Georgia Insurance Commissioner claims timeline

---

## First-Hand Data Used

- listings-summary.json dated 2026-12-01 (within 7-day freshness window)
- Evans: 7 homes listed, $1,250–$2,695/month
- Quote: "As of December 1, 2026, the 7 homes we have listed in Evans are asking $1,250 to $2,695 a month"
- site-facts.json: 4.8 stars, 30 reviews, 31 homes listed

---

## Image Status

**Runway connector not available.** Authentication failed at session start — connector requires re-authorization in claude.ai settings.

No `image-jobs/` file created. No hero, body, or social images committed.

The two body `<figure>` blocks written in the initial draft were removed from the post source per SKILL §7.6 before commit. The `drop-missing-figures` Eleventy transform would have suppressed them at build time regardless, but source is clean.

The post will render without hero or social image. The `exists` filter in `base.njk` guards hero/share image conditionally — no broken image references at build time.

**Runway reconnection required** before next session. User should re-authorize at claude.ai connector settings.

---

## Intelligence File Updates

- `content-map.json`: `maintenance` cluster coverage raised 0.87 → 0.88; slug appended to posts[]; lastUpdated set to 2026-12-01
- `published-log.json`: New entry appended (slug, cluster=maintenance, persona=P2, schema=[BlogPosting,FAQPage,HowTo], imageStatus=none/Runway-not-attached)

---

## Cluster Coverage Snapshot (post-publish)

| Cluster | Coverage | Notes |
|---|---|---|
| maintenance | 0.88 | ↑ from 0.87; first P2 post in cluster |
| rent-collection-pricing | 0.88 | unchanged |
| inspections | 0.88 | unchanged |
| technology | 0.88 | unchanged |

Next weakest clusters are now tied at 0.88. Recommend targeting `rent-collection-pricing` or `technology` next, with persona rotation toward P3 or P4 (P2 just filled today).

---

## Priority Queue Status

| Item | Status |
|---|---|
| BAH 2027 rate-change impact on CSRA rents | HOLD — awaiting DoD December announcement (~Dec 11–13) |
| AppFolio maintenance request tenant guide | Active P5 candidate for technology cluster |
| Divorce + rental property Columbia County (buy-out + rental conversion angle) | Active P2 candidate; different angle from existing divorce post |

---

**Published:** Frozen Pipes and Winter Plumbing: A CSRA Rental Landlord's Guide — https://mcbride-pm.com/blog/frozen-pipes-winter-plumbing-csra-rental-property-landlord-guide/ · Persona: P2 · Words: ~2,400 · Internal: 10 · External: 5 · Images: none — Runway connector not attached to this routine
