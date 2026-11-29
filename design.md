# We3Care Services — design

Status: creative direction approved on 28 November 2026. A readability and contrast refinement followed that approval. Design acceptance is not permission to launch. The earlier homepage remains at `/original`.

## Who it is for

Adults arranging support for themselves, family members and friends, and social workers or commissioners. The pages stay in ordinary words. The same front door serves all three, without a medical record.

The offer is support at home that leaves the person's own day intact. The primary action is Discuss your care needs. The second is Explore our services.

## Personality

Warm, competent, and adult. The brand promise is Support, Empower, and Thrive, written as three sentences about the day, the choices, and company. The headline is:

Your life.
Your choices.
Care that respects both.

This is a British care brand, not a luxury editorial layout, a charity campaign, or a care marketplace. Forest and gold come from the supplied logo, sampled on 28 November 2026. The suggested forest `#104B35` was not used, because the logo and the illustrated uniforms are the yellower green `#0c561f`. Putting a second green beside the mark would split the brand. Gold `#d8a32d` is a short rule only. It is about 2.1:1 on ivory, so it is never text.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--forest` | `#0c561f` | Logo green. Headings, the primary button, the live-in panel, the respite band, focus |
| `--forest-deep` | `#083916` | Button hover and active |
| `--ivory` | `#faf7f0` | Page ground and text on forest |
| `--sage` | `#d4e1d4` | Preview bar, principles, journey band, side panels |
| `--ink-warm` | `#23322b` | Body text |
| `--gold` | `#d8a32d` | Rules only |
| `--danger` | `#8c1d1d` | Form errors |

Ivory and sage carry the welcome. Forest is used where the brand needs to speak: the mark, headings, one or two panels, and the button. Large fields of saturated green are not the page ground.

Measured contrast on the rendered homepage: body 12.56:1, forest heading on ivory 8.29:1, ivory button label on forest 8.29:1, sage preview bar 9.93:1. Forest on sage is 6.56:1.

## Type

Display: Fraunces, 500 to 700. Body and controls: Atkinson Hyperlegible, 400 and 700, at 18px. Both are free to use. Piazzolla remains only on `/original`.

Headings use a tighter line height and `text-wrap: balance`. The hero keeps the three lines. The third line is italic, the way a closing phrase sits on [Inspired by Nicola](https://www.inspiredbynicola.co.uk/). The interface does not repeat Support · Empower · Thrive as a slogan. Those middle dots exist in the logo file.

## Chrome

The header is ivory, with the supplied lockup recolored so its near-white ground matches the page. The original logo files are unchanged. Navigation is About, Services, How care begins, Contact, and the primary action. On a narrow screen the links sit behind a Menu button. Escape closes it. The current page is underlined.

A sage bar above the header says CQC registration is in progress, gives the email, phone number and WhatsApp link, and says the form does not send an enquiry.

The footer carries the full logo, the Companies House identity, the area, and the contact details. The illustration captions have been removed. The pictures are approved for the site.

## Photography

Five coordinated illustrations, supplied in `brand-imagery`, are the scenes on the current site. Public use, including the drawn uniforms, was approved on 28 November 2026. The disclaimer captions have been removed. Alt text still describes each scene.

Placement:

- Human Connection is the homepage photograph, set beside the headline rather than underneath it. The quiet space stays on the left of the picture and the two people stay on the right. A row of the other four scenes sits under that opening, in the spirit of the picture rail on Inspired by Nicola and the calm first screen on [Pilates Barn](https://www.pilates-barn.co.uk/). Their colours, photographs, and wording are not used.
- Everyday Independence is home care.
- Independent Living is specialist support and the services index. It is a British garden, not a street outing.
- Meaningful Companionship is companionship.
- Planning Together is the care journey, on the homepage and on How care begins.

Live-in care, supported living, respite, and night care are type-led. No illustration was stretched to cover a service it does not show.

## Pages

Home, About, Our services, seven service pages, How care begins, Contact, Privacy, and Accessibility. Supported living is a separate page and says it is not confirmed and not the same as live-in care. The enquiry collects a name, an email or telephone number, who is asking, an optional area, and an optional note. It does not ask for a diagnosis, medication, or a care history. Until a recipient is approved, a successful check stays in the browser and says that nothing was sent.

## Hallmark, where it disagreed

The logo green stays, against a generic ban on healthcare green and against the suggested `#104B35`. The word Empower stays, because it is one of the three brand words and the sentence under it says what it means. The service pages are longer than a landing-page word budget because they are the place a family or a commissioner reads the offer. A breadcrumb link, Our services, sits above each service title. The third hero line is the one accented line on the page. The stamp comment is the first line of `app/site.css`. `app/globals.css` is shared with the preserved prototype, so it does not carry that stamp.

## Skills

AdZenMedia Website Design Standard v2.0.1 set the workflow. Hallmark was the specialist check, not the art director. No other client's visual system was copied. No central skill file was edited. No paid API was called.
