# Visual asset register

Checked 28 November 2026. Masters in `brand-imagery` were not edited. The website uses WebP derivatives in `public/images/brand`. The supplied logo PNG was not overwritten. Ivory header and footer crops are new files.

These scenes are illustrations made for We3Care. They are not photographs of clients, colleagues, or premises. A uniform in an illustration is not evidence of current staff, training, or capacity. Public use is a launch requirement and is not yet approved.

## Illustrations

| Role | Master | Pixels | Bytes | Uniform | Derivative |
| --- | --- | --- | --- | --- | --- |
| Human Connection, homepage hero | `01 - Human Connection.png` | 1448×1086 | 2,420,007 | No | `human-connection.webp` and the 720 and 1100 widths |
| Everyday Independence, home care | `02 - Everyday Independence.png` | 1448×1086 | 2,544,693 | Yes | `everyday-independence.webp` |
| Independent Living, specialist support | `03 - Independent Living.png` | 1536×1024 | 2,636,593 | No | `independent-living.webp` |
| Meaningful Companionship | `04 - Meaningful Companionship.png` | 1448×1086 | 2,543,138 | Yes | `companionship.webp` |
| Planning Together, the proposed journey | `05 - Planning Together.png` | 1448×1086 | 2,446,652 | Yes | `planning-together.webp` |

Each derivative set is the full WebP plus `-720.webp` and `-1100.webp`. Delivered bytes are about 40–56 KB at the small width, 79–101 KB at 1100, and 122–160 KB for the full file. The browser selects from `srcset`. Below-fold images use lazy loading. The hero is eager.

Independent Living is a garden with a wheelchair user and a raised bed. It is not a street or community-outing photograph. Planning Together shows a tablet and a notebook. The papers are not a readable care record.

## Crops

| Image | Where | Object position |
| --- | --- | --- |
| Human Connection | Hero | `72% 42%`, so the two people stay on the right |
| Everyday Independence | Home feature and the home-care page | `center 32%` on the home feature, `center 35%` on the service page |
| Independent Living | Home specialist band and the services index | `28% center` on the home band, `32% center` on the service page |
| Companionship | Home feature and the companionship page | `center 40%` on the service page |
| Planning Together | Home journey and How care begins | `center 35%` on the home, `center 40%` on the journey page |

On a narrow screen the hero image is 13.5rem tall and the caption sits under it, so the headline and the primary button remain on the first phone screen.

## Captions

Images without a drawn uniform:

> Illustration, not a We3Care client, colleague or home.

Images with a drawn uniform:

> Illustration, not a We3Care client, colleague or home. The uniform is drawn for this scene. It is not evidence of current staff.

The same distinction is in the footer and in the privacy note. Alt text describes the scene. It does not name anyone as a client or a colleague.

## Logo

| File | Role |
| --- | --- |
| `We3Care Services logo.png` | Supplied master. Unchanged. |
| `public/logo-lockup.png`, `logo-lockup-white.png`, `logo-full.png` | Earlier crops. Unchanged. |
| `public/logo-lockup-ivory.png` | Header mark. Near-white pixels shifted to ivory so the mark is not a white box. |
| `public/logo-full-ivory.png` | Footer mark, same treatment. |

The logo file contains the words Support, Empower, and Thrive with middle dots, and SERVICES in capitals. The interface does not repeat that lockup as text.

## What is not on the site

No Pexels photographs remain on the current pages. They remain only inside the preserved `/original` prototype. No testimonials, staff portraits, awards, or stock substitutes were added.
