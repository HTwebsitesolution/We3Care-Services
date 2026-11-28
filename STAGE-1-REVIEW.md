# Stage 1 review — We3Care Services

A homepage prototype for approval. The rest of the site is not built. `design.md` records the same direction and is not approved until you say so.

Skills actually loaded: AdZenMedia Website Design Standard v2.0.1 (`SKILL.md`, `art-direction.md`, `visual-references.md`, `visual-assets.md`, `workflow.md`, `quality.md`) and Hallmark as a specialist check (`SKILL.md`, `brand-truth.md`, `direction.md`, `fonts.md`). The AUREN benchmark was not opened.

## 1. Business and service analysis

The supplied notes describe visiting support, live-in support, nights, respite, companionship, and specialist support at home. Domiciliary care, daily home care, and home care and support are the same visiting service said three ways. They are one offer: home care. Companionship, nights, respite and live-in care stay separate because a family looks for them by those names. Dementia, Parkinson's, physical disability, learning disability and end of life share one home-based plan, so they are grouped as specialist support rather than five thin pages.

The notes were rewritten. They are not the old copy with the company name swapped. The Word file itself now says We3Care Services in the ten places that previously said Supreme Care or Supreme Care Home.

Supported living is not live-in care. Live-in care, in these notes, is a care worker living in the person's current home. Supported living, in ordinary UK use, is a separate home (often with its own tenancy) and a separate support package. The notes never describe tenancies, shared houses, or housing. The homepage says that in the live-in section and does not list supported living as a service. See question 9 in `CLIENT-CONFIRMATION.md`.

Claims in the notes that are not used on the site: that staff are experienced, trained or highly trained; that medication support and catheter care are already offered; that care is available around the clock; that the provider is an established local service. None of those are evidenced.

## 2. What was verified

Verified on 28 November 2026.

| Fact | Source |
| --- | --- |
| WE3CARE SERVICES LIMITED, company 17554343, active private limited company | https://find-and-update.company-information.service.gov.uk/company/17554343 |
| Incorporated 31 October 2026 | Same page |
| Registered office: Challenge House, 616 Mitcham Road, Suite 132, Croydon, CR0 3AA | Same page. It matches the address you supplied. |
| SIC 86900, other human health activities. This is not a care licence. | Same page |
| Director: Christine King, appointed 31 October 2026 | https://find-and-update.company-information.service.gov.uk/company/17554343/officers |
| No CQC result for the name "We3Care" | https://www.cqc.org.uk/search/all?query=%22We3Care%22 |

Other CQC profiles for WeCARE, We Care Services and similar names are different companies, at other addresses, and are not used.

The homepage publishes the legal name, company number, registered office, and a sentence that CQC registration will be added when it exists. It does not publish a rating, a phone number, an email, a coverage area, a price, a review, or a claim about staff checks.

Outstanding questions are only in `CLIENT-CONFIRMATION.md`.

## 3. References

Three rendered homepages, 28 November 2026.

The Good Care Group leads with a photograph, a phone number and rating badges. The headline sits under the picture, and a cookie panel covers the hero. Useful lesson: the first screen must carry the offer and the action, not a badge. Their teal script logo and outdoor smile are theirs.

Dimensions leads with a person using a wheelchair, in a real room, and the line "So I can be me". Families, tenants and commissioners have separate paths, including easy read. Useful lesson: the person whose life it is comes first, and a professional can still find the door. Their purple identity, news grid and photography stay with them.

Elder is a split headline and photograph, then four claim cards, with "Find a carer" as the action. It is a marketplace: profiles, prices, reviews, awards. Useful lesson: name the kinds of support in plain language, and separate families from people who arrange care for work. The split hero, the statistics and the portal are not this project. You asked for no client portal.

## 4. Creative direction

One direction. The day stays yours.

The first screen is a forest field. The headline, one sentence and the primary action sit on the left. Support, Empower and Thrive stand in a column on the right, with a gold rule, taken from the logo rather than set as a dotted slogan. The header holds the real logo on paper. A single photograph comes after the hero: an older woman gardening from her wheelchair. Service names open in place. How care begins is three sentences, not a row of numbered cards.

## 5. Architecture, after approval

Home. About. Services, as the index. Home care, which absorbs domiciliary care, daily home care, and home care and support. Live-in care. Respite. Night care. Companionship. Specialist support, as one page with sections, not five pages. How care begins. Contact. Privacy. Accessibility.

Supported living only if you confirm the model. If you do, it is its own page, not a paragraph under live-in care.

Families and professionals share the enquiry. The role field tells them apart. No portal, no recruitment system, no care records.

## 6. Visual asset plan

Use the supplied logo. Header crop is the emblem and wordmark. Footer is the full mark, including the tagline.

The only photograph in the preview is Pexels 33768859, Centre for Ageing Better, Pexels licence, free to use including commercially. It is captioned as illustrative.

A young couple in a styled kitchen was downloaded and rejected. It showed the wrong life. It is not in the site.

Before launch, replace that one library picture with photography you have rights to, covering home, companionship, community and a wider range of people. A generation brief, if you want one later: ordinary British homes, available light, adults of different ages and ethnicities doing a normal activity themselves, a care worker present as another adult rather than a uniformed figure, no hospital equipment, no posed group smile. Do not caption generated images as real clients.

## 7 and 8. Prototypes

Desktop and mobile renders are the running homepage at `/`. Preview only: `noindex`, and the form does not transmit.

## 9. Technical architecture

Next.js and TypeScript, App Router, deployed later in a way Vercel can host. No database, no paid API, no analytics. Fonts are loaded by Next and served with the site. Images use width and height, not a fill layout. The enquiry posts nowhere. Production should add one approved delivery path, a real privacy notice, and removal of `noindex` only when you say the site is public.

Target: WCAG 2.2 AA. This preview is not a conformance claim.

## 10. Implementation plan, after you approve

1. Lock `design.md`.
2. Build the pages in section 5, reusing this homepage. No extra pages for SEO.
3. Connect the form only after the address, retention and privacy notice are confirmed.
4. Add CQC status, phone, email and coverage only from your answers.
5. One review pass on the rendered site: keyboard, 320, 375, 768, 1024 and 1440, reduced motion, and the empty and error states of the form.

Do not deploy and do not open a remote repository until you ask.
