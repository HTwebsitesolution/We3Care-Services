# Technical verification

Date: 28 November 2026. Preview: http://localhost:3461

This is a private development preview. `noindex` is set in the page metadata, and `robots.txt` disallows every path. Neither of those is access protection. The preview server is bound to 127.0.0.1 so it is not offered on the local network. Anyone who can use this computer can still open the address. The site has not been deployed.

## What was measured

The figures in this first section are from the build before the readability refinement. The section “Readability refinement” replaces them where the two differ.

Production typecheck: `npx tsc --noEmit` completed with no errors. The production build's own type and lint pass is recorded below. There is no separate ESLint script in `package.json`.

Routes, all HTTP 200 from the local server: `/`, `/about`, `/services`, `/services/home-care`, `/services/live-in-care`, `/services/supported-living`, `/services/respite-care`, `/services/night-care`, `/services/companionship`, `/services/specialist-support`, `/how-care-begins`, `/contact`, `/privacy`, `/accessibility`, `/original`, `/robots.txt`.

Hero at 1440×900: heading top 325px, actions bottom 735px, inside the viewport. At 1280×800: heading top 285px, actions bottom 674px, scroll position 0. The headline, the sentence, and the primary button fit. At 390×844 the primary button runs from 753px to 808px, so the whole control is on the first screen.

Keyboard, using Chrome key events rather than `element.focus()`. From the top of the homepage the order is Skip to content, We3Care home, About, Services, How care begins, Contact, then Discuss your care needs. Each focused control had a solid 3px outline in the forest green `rgb(12, 86, 31)`. On a 390px screen the third stop is the Menu button. Space opens it (`aria-expanded` becomes true and the label changes to Close). Escape closes it.

On Contact, the tab order continues through the four audience links and then the name, email, telephone, role, and area fields, each with the same 3px outline.

Overflow, measured from element rectangles rather than `scrollWidth` alone, at 320, 375, 768, 1024, and 1440 on the homepage, home care, contact, and how care begins: no element crossed the viewport. `scrollWidth` matched `innerWidth` at each size.

Contrast on the rendered homepage: body text 12.56:1, forest headings on ivory 8.29:1, the button 8.29:1, the sage preview bar 9.93:1, the text link 8.29:1. Gold is not used for text.

Reduced motion: with `prefers-reduced-motion: reduce`, the button's transition is `none 0s`.

Images: the hero WebP and the first home-care image loaded immediately. Companionship, Independent Living, and Planning Together are lazy and were incomplete until scrolled into view, then complete. The header logo is decorative inside a link named We3Care home. The footer logo is named.

Enquiry, after React had hydrated, with a real click on the form button: an empty form stays on `/contact` and shows "Enter your name.", "Add an email address or a telephone number.", and "Tell us who is enquiring." A completed check stays on `/contact` with an empty query string and the status "Nothing was sent." `/contact?as=family` preselects "A family member or friend". Nothing is transmitted.

## Readability refinement

Measured after the approved direction was kept and the contrast defect was corrected.

Live-in heading, paragraph and link on forest: 8.29:1. Respite heading, paragraph and link on the deeper forest: 12.21:1. Night heading on sage: 6.56:1. Night paragraph on sage: 9.93:1. Body text: 12.56:1 at 20px. Navigation link: 12.56:1 at 18px. Button: 8.29:1. Preview bar: 9.93:1. Footer headings: 8.29:1. Captions: 12.56:1 at 17px.

Hero at 1440×900: heading top 326px, primary button bottom 751px, inside the viewport. At 390×844 the primary button runs from 768px to 827px, so the whole control is on the first screen.

Keyboard order from the top of the homepage, using Chrome key events: Skip to content, We3Care home, About, Services, How care begins, Contact, Discuss your care needs. Each stop showed a solid 3px outline. On a 390px screen, Space opens the menu and Escape closes it.

Overflow from element rectangles at 320, 375, 768, 1024 and 1440 across all current routes: one services-page link crossed a 320px viewport before the index list was allowed to stack. After that change, the 320px services page had no crossing element.

An empty enquiry stays on `/contact` and shows the three missing-field messages. A completed check stays on `/contact` with no query string and begins “Nothing was sent.” Reduced motion sets the button transition to 0s.

All fourteen current routes returned HTTP 200.

## One refinement pass

Two defects were fixed after the first rendered inspection.

The five journey titles on How care begins were breaking in the middle of words. The shared heading size was winning over the step size, so a large heading was squeezed into five columns. The step headings are now 1.45rem, and from 860px to 1200px the steps sit in three columns.

On a 390×844 screen the hero photograph was tall enough that the primary button was cut off. The mobile photograph is now 13.5rem, and the button sits fully in the first screen.

No further redesign was made.

## Hallmark

Static check of `app` and `components`, scope app, render off. Result: 5 floor fails, 16 reflexes, 4 warns. Rendered Hallmark was not run as a second browser crawl. The rendered checks above were made in headless Chrome against the local server. Exceptions, one at a time:

1. Gate 19 flags the word Empower on the homepage, About, and the preserved `/original` page. It stays. It is one of the three brand words, and the sentence under it says that the person keeps the choices in the plan.
2. Gate 20 wants the Hallmark stamp on the first line of every CSS file. The stamp is the first line of `app/site.css`, which is the current site. `app/globals.css` is shared with `/original`, so it was not restamped.
3. Gate 54 flags "Our services" before each service title. It is a link back to the service index, not a decorative eyebrow.
4. Gate 38iii flags the third hero line. That line is the single accented line in the hero, which is the signature the brief asked for.
5. The logo green `#0c561f` is kept instead of the suggested `#104B35`, so the mark and the illustrated uniforms stay one colour. Gold is never text.
6. The logo file contains middle dots and the word SERVICES in capitals. The interface writes the three principles as sentences.
7. Service, about, privacy, and accessibility pages are longer than an 80-word landing budget. They are the pages where the offer and the limits are read.
8. Pure white in `globals.css` belongs to the preserved prototype and to shared form controls. The current page ground is ivory.
9. The side stripes and the dark hero warning in `globals.css` belong to `/original`.

No floor fail was hidden by turning the checker off. The fails above were left in place for the reasons given.

## Build

`npx next build` was run again after the readability refinement. Next.js 15.5.29 compiled, linted and typechecked, and generated 19 static pages. Shared JavaScript is 103 kB. The homepage first load is 108 kB. Contact is server-rendered. The seven service pages are static. `/robots.txt` is included. `npx tsc --noEmit` also completed with no errors. There is no separate ESLint script.

## Local performance

No Lighthouse score is claimed. The production route table is the measurement used here: small page bundles, static HTML for the reading pages, and lazy images below the fold. The hero image is requested immediately.

## What this does not claim

This is not a WCAG conformance certificate, a CQC registration, or proof that an enquiry can be delivered. Companies House details on the site match the record already checked on 28 November 2026 for company 17554343. SIC 86900 is not a care licence.
