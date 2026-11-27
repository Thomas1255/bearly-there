# Bearly There design system

Phase 1 review draft. Each concept uses the same Connect challenge, “Ask one small question,” so the bear, screen hierarchy, and memory treatment can be compared directly. The boards emphasize the smaller option for the comparison. The [first-run wireframes](design/FIRST_RUN.md) show the full set of actions.

## Woodland Storybook

![Woodland Storybook board with a cinnamon bear in a woodland clearing, a bookish challenge screen, and pressed beeswax memory cells](design/woodland-storybook.png)

Warm cream, painted gouache, and pine-green controls. The bear is a patient, slightly wry companion with a broad muzzle and moss neckerchief. Keep the illustration to a quiet vignette above the challenge or beside the outcome. The honeycomb looks like a small cluster of pressed wax, with a speech mark or leaf cut into each piece.

**Trade-off.** It makes the bear and honeycomb feel like parts of the same world. The typography and restrained character poses should keep it comfortable for adults.

## Trail Field Guide

![Trail Field Guide board with a black bear rendered as a linocut, a field-guide challenge screen, and embossed honeycomb stamps](design/trail-field-guide.png)

Bone paper, spruce ink, sparse contour lines, and rust-orange accents. The satchel-wearing bear is curious and practical. The screen uses strong editorial rules and the honeycomb gathers ink stamps like marks in a field notebook.

**Trade-off.** Its crisp shapes and stark palette can read well at a glance. Show familiar places such as a kitchen or a bus stop alongside woodland art so Connect and Grow feel at home in this direction.

## Window Seat

![Window Seat board with a slate-blue bear by a rainy window, a warm ivory challenge screen, and translucent amber and blue honeycomb cells](design/window-seat.png)

Cut-paper shapes, rain blue, warm ivory, and plum. The scarf-wearing bear is a quiet observer who makes familiar places feel worth exploring. Pair flat plum controls with a small collage, and let the honeycomb catch light like a growing collection of colored glass.

**Trade-off.** The everyday settings work naturally for small independent steps. Keep the cell outlines and symbols opaque so the glass treatment remains legible.

**Recommendation.** Start with Woodland Storybook. The warm bear, quiet page, and wax memories tie the daily suggestion to the honeycomb with the least explanation. Use a restrained adult-facing serif and a compact bear vignette so the task stays easy to find.

## Companion and voice

The bear is observant and quietly funny. A greeting can be as short as “One question is plenty.” For an easier step, “Try it out loud first.” On a return after time away, “Good to see you. Want a little step today?” The bear responds to what the person chose, especially when they make a step smaller or decide to try again. Save dialogue for a greeting, a helpful nudge, or a response to an outcome. The same base poses should read clearly as a small greeting, listening, and a subdued celebration.

## Draft tokens

| Direction | Canvas | Ink | Secondary text | Primary action | Illustration accent | Candidate typography |
| --- | --- | --- | --- | --- | --- | --- |
| Woodland Storybook | `#FBF3E5` | `#35271D` | `#625144` | `#2B4B38` | `#E3AC51` | Hedvig Letters Serif / Instrument Sans |
| Trail Field Guide | `#F7EEDF` | `#202B23` | `#48574E` | `#244436` | `#A54D27` | Source Serif 4 / Source Sans 3 |
| Window Seat | `#F9EFE5` | `#332333` | `#5E4B5F` | `#572643` | `#DB9D49` | Instrument Sans / system sans |

Use the canvas color for text on the solid primary action. Calculated flat-color ratios for ink on canvas, secondary text on canvas, and the primary label on its fill are **13.06 / 6.85 / 8.80** for Woodland, **12.75 / 6.64 / 9.33** for Trail, and **12.95 / 6.99 / 10.49** for Window Seat. These are token calculations. The boards are visual references and device accessibility is pending. Use dark, clearly visible outlines and marks for focus and selection. Target 4.5:1 for body text and 3:1 for meaningful icons and state indicators. [Text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

| Role | Proposed starting value |
| --- | --- |
| Type sizes and line heights | Display 32/38, screen title 26/32, body 17/25, supporting metadata 14/20. Support platform text scaling and wrap titles, options, and buttons without truncation. |
| Spacing | 4, 8, 12, 16, 24, 32, 48. Start with 24 at screen edges, 24–32 between sections, and 12–16 inside groups. |
| Controls | Use one solid action for the next step when there is a clear next step. Use equally weighted labeled buttons for **I did it** and **I tried**. Aim for a 48-unit minimum target in both dimensions, generous spacing, and a visible focus outline. [Apple accessibility controls](https://developer.apple.com/design/human-interface-guidelines/accessibility) · [Android accessibility targets](https://developer.android.com/guide/topics/ui/accessibility/apps) |
| Surfaces and illustration | Quiet reading surface, modest 12-unit control corner radius, and occasional 1-unit dividers. Keep the illustrated texture around the bear or inside memory cells. Keep app copy as native text. |
| Motion | Start with a 180–240 ms opacity transition for the new cell and a brief bear reaction after a save. Use an immediate reveal and static reaction with reduced motion. |

## Honeycomb behavior

- **Form.** Use a point-up hexagonal SVG layout. Start the first completed experience at the origin and append to an adjacent edge position using a consistent order. Store a stable cell position as the collection grows, so syncing or revisiting it preserves the map. Draw the irregular outer edge using the outline of the cells earned so far.
- **Meaning.** Use a speech mark for Connect, a sprout for Grow, and a compass for Explore. Each selected cell gets an outline and a summary with the challenge title, journey, and date. Store attempts in the List view alongside completions. The visual and list views open the same memory details.
- **Interaction.** Show a readable neighborhood around the selected cell on small screens. Offer labeled **Older** and **Newer** controls when there are more experiences than fit, with the chronological **List** available without a gesture. Center on the latest completed experience by default and keep selection when opening and returning from a detail.
- **Prototype plan.** Use SVG for stable cell geometry and style. Test native touch and accessibility targets over the shapes on both platforms. Label targets with the challenge, journey, and date, and keep the selected state available to VoiceOver and TalkBack. Verify empty, single-cell, and large collections, plus narrow screens, large text, and reduced motion.

## Review

Compare the three boards for adult tone, how quickly the challenge reads, and which memory treatment feels worth revisiting. Then read the first-run wireframes as a new user taking the smaller step. Follow that step through **I tried**, **Later**, and **Finish saving**. Read the completion path separately and check that the comb and List lead to the same completed memory.

The decisions for this review are the art direction and whether the five-minute default, sign-in on first save, and private attempt history fit the experience. Phase 2 begins with a separate approval after these design decisions. [Development roadmap](ROADMAP.md)

<details>
<summary>Concept board prompts</summary>

The boards were created with the built-in image generation tool. Each prompt combines the common brief with one direction below.

> Use case: ui-mockup. Create a wide landscape design-review board for Bearly There, a calm mobile app about taking one small real-world step. Art-direction proof for adults. Use a refined, editorial three-part layout on a single shared background: a generous bear character study on the left, one front-facing flat mobile challenge screen at center, and a tactile memory honeycomb study on the right. Present all three prominently, with ample margins. Keep the character design consistent between the large study and the phone. In the phone, show clear reading order and whitespace, with the exact text “Ask one small question”, “2–5 min”, “Ask someone you know how their day is going.”, and “Make it smaller”. Add no other app copy. At right, depict a meaningful, irregular cluster of six or so hexagonal memory cells grown from the center, with a speech mark or leaf or small landmark in selected cells and an outlined selected hex. Leave away scores, streaks, padlocks, prizes, logos, extra captions, and watermarks. Large direction title at the top, only as supplied.

> Title “Woodland Storybook”. Warm oat paper, honey ochre, chestnut, and pine green. A softly rounded cinnamon bear with a broad muzzle, a moss-green neckerchief and a small asymmetrical ear silhouette sits near a fern at the edge of a woodland clearing. Matte gouache and dry colored pencil with quiet, daylight warmth. Natural bear proportions and a droll, kindly glance. Use a bookish serif heading and a clean readable sans body, dark brown ink, a pale paper surface, and one deep pine primary action. Build the irregular honeycomb from thin layered golden beeswax shapes with pressed symbol marks and clean edges. Keep all text on an untextured surface.

> Title “Trail Field Guide”. Uncoated bone paper, deep spruce, umber and one rust-orange accent. An independent small black bear with one tan cheek patch and a canvas shoulder satchel walks in profile, glancing back. Bold hand-carved linocut, visible hatch marks, sparse topographic linework outside the reading area. Flat field-guide spread, ink rules and one simple action, with an editorial serif heading and sans body. Turn the honeycomb into an asymmetrical inset of embossed field stamps, with a sturdy outlined active hex and clear central symbols. Keep the cream phone surface quiet and text highly legible.

> Title “Window Seat”. Soft rain-blue, warm ivory, plum ink and amber. A shaggy slate-blue bear with a pale muzzle and a rust knit scarf sits near a broad window in a quiet room. Handmade cut-paper collage with torn edges, spare geometric shapes, dusk light and a single warm pool of light. Use a humanist sans heading and body, a light ivory phone surface with plum ink and a solid plum primary action. Make the honeycomb a growing irregular mosaic of translucent amber and dusty blue glass hexes with etched symbols, like a few memories gathering light. Keep generous air around the screen and reserve texture for illustrations.

</details>
