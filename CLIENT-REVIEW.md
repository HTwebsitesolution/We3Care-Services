# We3Care Services — client review

28 November 2026. Private preview: http://127.0.0.1:3461

The creative direction is accepted. This note records the refinement that followed that acceptance, and the separate decision still required before launch.

## What was accepted

Photography, typography, colour, the emotional tone, and the brand. The headline remains “Your life. Your choices. Care that respects both.” The earlier homepage is still at `/original`. Nothing in this refinement is a new creative direction.

## What changed after acceptance

Live-in care and respite headings were forest green on a forest background, so they failed contrast. They are now ivory. Measured contrast: live-in headings, text and links 8.29:1; respite headings, text and links 12.21:1; night-care heading on sage 6.56:1; body text 12.56:1. Body type is 20px. Navigation links are 18px, bold, and underlined. Captions are 17px.

Customer-facing headings now read “Our promise to you”, “Specialist support, centred on you”, and “We're here to listen”. The care journey is written as a conversation, an honest answer, and a plan. Registration, supported living, night cover and clinical tasks stay qualified. Those limits are separated from the welcome, including in the footer.

The enquiry still has three paths: for yourself, for someone you love, and for professionals. It does not send. An empty form lists what is missing. A completed check says that nothing was sent.

## Screenshots

Desktop, tablet and mobile captures of every principal page are in `review/after/desktop`, `review/after/tablet` and `review/after/mobile`. The homepage opening screens are `review/after/home-desktop.png` and `review/after/home-mobile.png`. The previous homepage, before this site, is in `review/before`.

## Design acceptance is not a launch

Approving the look does not approve publication, regulated care, or the illustrations as pictures of real people. The preview bar, `noindex`, and the demonstration form stay until the checklist below is complete. `noindex` is not access protection. The preview server is bound to this computer.

## Launch checklist

- Confirm the Companies House identity may be published, and whether any person is named.
- CQC registration is in progress. Regulated activities are still to be confirmed. Visiting area is Croydon, Merton and Sutton.
- Confirm which services are actually offered. Supported living is not live-in care and is not confirmed. Nights, medication, catheter care and end-of-life support stay qualified until the wording is approved.
- The five illustrations, including the drawn uniforms, were approved for the website on 28 November 2026. The disclaimer captions have been removed. The pictures are not labelled as named clients or colleagues.
- Email info@we3careservices.co.uk is published. The telephone number 020 7946 0990 is a temporary example and must be replaced before launch.
- Privacy contact is info@we3careservices.co.uk. ICO registration is still not confirmed. The on-site form must keep saying that nothing was sent.
- Prices are “call for enquiries”. Testimonials will be added later. Staff profiles are not included yet. Do not invent response times, years of experience, or client numbers.
- Remove the preview bar and the noindex rule only after the items above. A public address still needs real access control if the preview must stay private.

## Hallmark exceptions

Static check: 5 floor fails, 15 reflexes, 3 warns. Rendered Hallmark was not run as a second crawl. These checks were made in headless Chrome. Each floor fail is kept on purpose:

1. The word Empower stays. It is one of the three brand words, and the sentence under it says the person keeps the choices.
2. The Hallmark stamp is the first line of `app/site.css`. `app/globals.css` is shared with `/original`.
3. “Our services” above each service title is a link back to the index, not a decorative label.
4. The third line of the hero is the one accented line the approved headline asks for.
5. The logo green `#0c561f` stays, rather than `#104B35`, so the mark and the illustrated uniforms match. Gold is never text.

The preserved `/original` page still carries its own white grounds and side stripes. Those were not restyled.
