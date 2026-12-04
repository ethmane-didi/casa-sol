# CASA SOL — Photography brief & asset checklist

Every photograph on the site should look as if it came from **one real house, photographed by one photographer, over one long weekend in early June**. This brief sets that direction. The checklist then lists every image the site uses, page by page.

---

## 1. The house we're photographing

Casa Sol is a restored 18th-century **finca on a hillside above a cove** in the Serra de Tramuntana, between Valldemossa and Deià. From the terraces you see olive groves falling towards the sea, with the mountains behind. Every image should be believable as this one place.

| Element | Use | Avoid |
| --- | --- | --- |
| Architecture | Honey-coloured *marès* limestone, lime-plastered walls, **sage-green shutters**, arched openings, terracotta roof tiles, old timber beams | Modern glass boxes, white Cycladic cubes, stucco villas |
| Landscape | Old olive trees, dry-stone terraces, cypress, carob, rosemary, lavender, a little bougainvillea. Palms only near the water | Tropical gardens, lawns, dense palm groves |
| Materials & props | Stonewashed linen, stoneware and terracotta, rush-seat chairs, hand-blown glass, oak, brass | Plastic, chrome, branded products, logos, bright textiles |
| People | Few and candid: half-turned, walking away, hands, silhouettes. Linen in sand, ivory and olive | Posed smiles at the camera, groups, swimwear-led shots, influencer poses |

> **Consistency note:** the current hero (`hero-finca-pool.jpg`) shows a seaside village with palms. The Figma crops show an inland olive-grove finca. A hillside finca above a cove reconciles the two: sea views from the pool, olive terraces around the house. Shoot all replacements to that brief.

## 2. Light, colour & grade

- **Exteriors:** golden hour, facing west, roughly 60–90 minutes before sunset. Long shadows, warm stone, a soft and slightly hazy sky. One "blue hour" moment is allowed, for the rooftop bar.
- **Interiors & suites:** soft late-morning daylight through shutters and sheer curtains. No flash; practical lamps are fine as accents.
- **Food:** natural side light in open shade, ideally dappled under the olive tree.
- **Grade:** warm whites (about 5200–5600 K, never blue). Gently lifted blacks, saturation about −10 to −15%, a muted teal sea, natural skin tones.
  - Mild grain is welcome.
  - No HDR, no crushed blacks, no orange-teal "travel influencer" grade.
- **Lens & framing:** 35–50 mm equivalent, eye level, straight verticals on architecture. Leave generous negative space, because the site sets large type on and around images. Avoid ultra-wide distortion; a drone is acceptable only for `location-cove.jpg`.
- **AI-generated images:** check carefully for warped furniture, extra limbs, melted text, impossible reflections and repeating tiles. Never include text, signage or watermarks.

## 3. Technical delivery

- **Format:** JPG in sRGB, quality 80–85, ideally under 1.5 MB per file. Next.js generates WebP/AVIF sizes automatically.
- **Size:** at least the dimensions listed. Larger is fine, as long as the aspect ratio matches or is slightly taller or wider.
- **Drop-in replacement:** save each file under the **exact filename** in `public/images/`. Dimensions are read at build time and frames crop with `object-fit: cover`, so a matching file needs **no code changes**. Restart `npm run dev` or rebuild afterwards.
- **New images** (marked **NEW**) must also be registered: import them in `src/lib/images.ts`, then add them to the relevant gallery array (in `src/lib/images.ts` or `src/lib/suites.ts`).
- Remove EXIF location data before publishing.

**Priority key:** **P1** = needed for launch (currently low resolution, missing, or doing a prominent job it wasn't shot for) · **P2** = strongly recommended · **P3** = nice to have.

---

## 4. Checklist by page

### Homepage `/`

#### Hero
| | |
| --- | --- |
| **File** | `public/images/hero-finca-pool.jpg` |
| **Size / ratio** | 2880 × 1620 min · 16:9 landscape |
| **Subject** | The finca's pool terrace: a long infinity-edge pool leading the eye to the sea, the limestone house on one side, olive trees framing it |
| **Composition** | **Keep the left 45% calm** (sky, water, soft stone), because the headline "Somewhere under the sun." sits there. Horizon in the upper third. On phones the image crops to the **centre ~40% width**, so keep the pool and house there |
| **Light** | Golden hour, sun low and to the right, warm haze |
| **Used in** | Home hero (full screen), the Open Graph share card (generated automatically), Experience gallery |
| **Current** | 2752 × 1536 supplied image. Usable, but village and palms are off-brief (see §1) |
| **Priority** | P2 |

#### 01 · Philosophy
| | |
| --- | --- |
| **File** | `public/images/philosophy-archway.jpg` |
| **Size / ratio** | 1100 × 1400 min · 11:14 portrait |
| **Subject** | A weathered limestone archway or garden gate opening onto an old olive tree and a sunlit courtyard |
| **Composition** | The arch frames the tree near the centre. Stone texture at the edges; a terracotta pot as a detail |
| **Light** | Late-morning sun outside the arch, cooler shade in the foreground |
| **Used in** | Philosophy image (≈37% of viewport width, with parallax), Garden Suite gallery |
| **Current** | 524 × 668 crop from the Figma export. Too small, soft on retina |
| **Priority** | P1 |

#### 02 · Rooms & suites (cards). Same files as the suite page heroes, see below.

#### 03 · Experience: the six arches
Arch frames are **3:4 portrait with a round top**. The top ~25% is cut into a semicircle, so keep the subject in the **lower-middle 70%** and give it headroom.

| File | Size / ratio | Subject & composition | Light | Current | Priority |
| --- | --- | --- | --- | --- | --- |
| `amenity-pool.jpg` | 1200 × 1600 · 3:4 | The infinity pool seen along its length, one or two loungers with linen towels, sea beyond. No people facing the camera | Golden hour | 880 × 1100 crop of the hero, so the same scene appears twice | P2 |
| `amenity-spa.jpg` | 1200 × 1600 · 3:4 | Spa or hammam: limestone, arched windows, linen loungers, still water | Soft daylight with leaf shadows | ✅ **Supplied** (2500 × 1720 landscape, crops well to the arch). A portrait version would be ideal | P3 |
| `amenity-rooftop.jpg` | 1200 × 1600 · 3:4 | The rooftop bar at dusk: two cocktails on a stone ledge, sea and sunset beyond, lanterns lit | Blue hour or sunset | 976 × 1220 crop of the hero | P2 |
| *(Dining arch)* uses `dining-terrace-table.jpg` | — | — | — | Reused, works | — |
| *(Terraces arch)* uses `suite-terrace.jpg` | — | — | — | Reused | — |
| *(Suites arch)* uses `suite-sol.jpg` | — | — | — | Reused | — |

The same photos fill each arch's detail dialog (Pool, Spa, Rooftop Bar). There they appear larger, about 380 px wide.

#### The house from above
| | |
| --- | --- |
| **File** | `public/images/house-aerial.jpg` |
| **Size / ratio** | 2400 × 1600 min · 3:2 landscape |
| **Subject** | The finca from the air at sunset: limestone house, olive-tree terraces, pool, mountains on the horizon |
| **Used in** | Experience gallery, Terrace Suite gallery |
| **Current** | ✅ **Supplied** (2500 × 1665). The closest match to this brief so far, and the reference image for the "one real house" direction |
| **Priority** | — |

#### 03 · Experience gallery (lightbox, opened from "View the gallery")
Tiles are 4:3 and fill up to ~55% of the viewport; the lightbox shows the whole image. Shoot **3:2 landscape, 2400 × 1600**, subject centred.

| File | Subject | Light | Status | Priority |
| --- | --- | --- | --- | --- |
| `experience-bay.jpg` | The pool's edge over the bay with sailing boats | Sunset | 1640 × 1536 crop of the hero. Now used only in the Sol Suite and dining galleries | P3 |
| **NEW** `experience-garden.jpg` | A path through the olive terraces, a stone bench, rosemary | Golden hour | — | P2 |
| **NEW** `experience-yoga.jpg` | Morning yoga mat on the upper terrace, mountains behind; a person seen from behind or no person at all | Early morning | — | P3 |
| **NEW** `experience-cove.jpg` | Swimming in the nearby cove, seen from above on the rocks | Midday, clear water | (currently uses `location-cove.jpg`) | P3 |

#### 04 · Dining (home section)
| | |
| --- | --- |
| **File** | `public/images/dining-terrace-table.jpg` |
| **Size / ratio** | 1600 × 2000 min · 4:5 portrait |
| **Subject** | A long table under an olive tree, laid for lunch: linen cloth, stoneware, terracotta jugs, rush-seat chairs; the house wall with flowers to one side, valley or sea beyond |
| **Composition** | The table recedes diagonally. Keep the sky and canopy in the top third, because the image also fills the dining page's half-screen hero |
| **Light** | Dappled midday or early-afternoon shade |
| **Used in** | Home dining section (large), `/dining` hero (half screen), Dining arch, Sol Suite gallery, dining gallery |
| **Current** | 636 × 788 crop from the Figma export |
| **Priority** | P1 |

| | |
| --- | --- |
| **File** | `public/images/dining-plate.jpg` |
| **Size / ratio** | 1400 × 1200 min · 7:6 landscape |
| **Subject** | One signature dish on stoneware, for example burrata with grilled apricots and basil, with a glass of white wine and a linen napkin |
| **Composition** | 45° angle, plate slightly off-centre, shallow depth of field |
| **Light** | Soft side light in open shade, dappled |
| **Used in** | Home dining detail, `/dining` kitchen section, Garden Suite gallery, dining gallery |
| **Current** | 258 × 220 crop, **very small** |
| **Priority** | P1 |

#### 05 · Location
| | |
| --- | --- |
| **File** | `public/images/location-cove.jpg` |
| **Size / ratio** | 2000 × 1500 min · 4:3 landscape |
| **Subject** | A turquoise cove under pine-covered cliffs, the coastline receding, one small boat |
| **Composition** | Elevated (drone acceptable), cliffs leading in from one side, sky in the upper fifth |
| **Light** | Late morning, clear water |
| **Used in** | Location section (≈52% of viewport width, with parallax), Terrace Suite gallery, Experience gallery |
| **Current** | 716 × 532 crop from the Figma export |
| **Priority** | P1 |

---

### Suite pages `/suites/*`

Each suite image appears as a **homepage card (4:5)**, a **half-screen hero on the suite page** (about 720 × 900 on desktop, full width on phones), a booking-dialog thumbnail and the gallery's first image. Shoot **4:5 portrait, 1600 × 2000**, with the subject in the centre 60%.

| File | Subject & composition | Light | Current | Priority |
| --- | --- | --- | --- | --- |
| `suite-garden.jpg` | Ground-floor bedroom: bed in stonewashed linen facing wide-open glass doors, shaded terrace and sea beyond. Camera at the foot of the bed | Late morning | 560 × 430 landscape. **Too small, wrong orientation** | **P1** |
| `suite-sol.jpg` | Bedroom under whitewashed timber beams: sheer curtains, sculpted lit wall, wool throw. Calm and symmetrical | Soft afternoon, lamps on | 800 × 800 square | **P1** |
| `suite-terrace.jpg` | Bedroom seen through a whitewashed plaster arch: linen bed, beams, double vanity behind shuttered doors | Soft daylight | ✅ **Supplied** (1738 × 1304 landscape; crops well to 4:5). A portrait original at 1600 × 2000 would be sharper in the hero | P3 |
| `suite-terrace-facade.jpg` | The suite's sage-shuttered limestone façade above its private sun terrace with loungers | Golden hour | 440 × 560 crop from the Figma export. Used for the **Private Terraces** arch and the Terrace Suite gallery | P1 |

**Suite galleries.** Three **NEW** images per suite: 3:2 landscape, 2400 × 1600. Galleries currently reuse site-wide photos.

| Suite | `-02` | `-03` | `-04` | Priority |
| --- | --- | --- | --- | --- |
| Garden | `suite-garden-02.jpg`: rain shower and limestone vanity | `suite-garden-03.jpg`: breakfast on the terrace | `suite-garden-04.jpg`: detail, such as linen, a ceramic lamp or a terrace chair | P2 |
| Sol | `suite-sol-02.jpg`: freestanding stone bath | `suite-sol-03.jpg`: reading corner by the window | `suite-sol-04.jpg`: detail of beams and textures at dusk | P2 |
| Terrace | `suite-terrace-02.jpg`: separate sitting room | `suite-terrace-03.jpg`: bath and double vanity close-up | *(façade and terrace covered by `suite-terrace-facade.jpg`)* | P2 |

---

### Dining page `/dining`

- **Hero:** `dining-terrace-table.jpg` (see the homepage entry above).
- **Kitchen section:** `dining-plate.jpg` (see the homepage entry above).
- **Gallery.** **NEW** images, 3:2 landscape, 2400 × 1600:

| File | Subject | Light | Priority |
| --- | --- | --- | --- |
| `dining-breakfast.jpg` | Breakfast in the garden: ensaïmada, fruit, coffee, orange juice | Early morning | P2 |
| `dining-kitchen.jpg` | Hands at work: olive oil being poured, or tomatoes being cut. Hands only, no faces | Window light | P3 |
| `dining-dinner.jpg` | The terrace laid for dinner: candles, glassware, the sea at blue hour | Blue hour | P2 |
| `dining-rooftop.jpg` | Rooftop bar: cocktails with herbs, stone ledge, sunset | Sunset | P2 |

---

### Generated and shared assets (no photography needed)

- **Open Graph card:** generated from `hero-finca-pool.jpg` with the site's typography, at build time.
- **Favicon & Apple touch icon:** the vector sun mark (`src/app/icon.svg`, `src/app/apple-icon.tsx`).

---

## 5. Summary: what to supply

**Already supplied and installed:** `hero-finca-pool.jpg`, `amenity-spa.jpg`, `house-aerial.jpg`, `suite-terrace.jpg`, and the current `suite-garden.jpg` and `suite-sol.jpg` (both too small, see P1).

**P1, for launch (7 photos):** `suite-garden.jpg` (portrait, larger), `suite-sol.jpg` (portrait, larger), `dining-terrace-table.jpg`, `dining-plate.jpg`, `philosophy-archway.jpg`, `location-cove.jpg`, `suite-terrace-facade.jpg`.

**P2, strongly recommended:**
- Dedicated replacements for the hero crops: `amenity-pool.jpg`, `amenity-rooftop.jpg`
- `experience-garden.jpg`
- Eight suite gallery images
- `dining-breakfast.jpg`, `dining-dinner.jpg`, `dining-rooftop.jpg`
- Optionally, a re-shot `hero-finca-pool.jpg` that matches the hillside-finca brief

**P3, nice to have:** `experience-yoga.jpg`, `experience-cove.jpg`, `dining-kitchen.jpg`, a replacement `experience-bay.jpg`, and portrait versions of `amenity-spa.jpg` and `suite-terrace.jpg`.
