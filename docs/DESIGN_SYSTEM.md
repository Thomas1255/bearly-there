# Bearly There design system

## Illustrated honey design

The owner’s six-screen mobile reference guides the current frontend. Cream surfaces use `#FBF2E5`, chocolate ink uses `#351A10`, and amber actions use `#FFC525` with a light highlight and a deeper bottom edge. Nunito Black gives headings and controls their rounded shape. Body text uses the platform sans-serif.

The bundled artwork includes the [sunrise welcome](../assets/bear-sunrise.jpg), [woodland hive scene](../assets/hive-clearing.jpg), [Connect bear](../assets/bear-connect.png), [Grow bear](../assets/bear-grow.png), [Explore bear](../assets/bear-explore.png), and [meadow](../assets/hive-meadow.png). These are original illustrations generated for this app from the visual direction in the reference. The honeycomb, icons, copy, and controls render as native components.

The Today card puts the step in view with an immediate completion action and an easier alternative. Hive uses saved completions for filled cells and keeps attempts visible in List. The connected journey map shows starter challenges and highlights the current suggestion. The third path uses **Explore**, the written brief’s name. Pace choices map to the existing saved comfort and time settings. [Nunito font package](https://github.com/expo/google-fonts/tree/main/font-packages/nunito)

The concepts below record Phase 1. The [first-run wireframes](design/FIRST_RUN.md) show the previous Window Seat prototype.

## Window Seat

![Window Seat board with a slate-blue bear by a rainy window, a warm ivory challenge screen, and translucent amber and blue honeycomb cells](design/window-seat.png)

Cut-paper shapes, rain blue, warm ivory, and plum. The slate-blue bear wears a rust scarf and is a quiet observer who makes familiar places feel worth exploring. Use compact vignettes in everyday settings, with flat plum controls and live text on a quiet ivory surface. The honeycomb catches light like a growing collection of amber and rain-blue glass.

**At small sizes.** Keep the bear’s broad silhouette, pale muzzle, and scarf readable. Use simple opaque symbols and a solid selection outline on the honeycomb. Reserve paper grain for illustrations and the glass effect for cell interiors.

## Other concepts considered

The original boards use the same challenge and emphasize its smaller option for comparison.

### Woodland Storybook

![Woodland Storybook board with a cinnamon bear in a woodland clearing, a bookish challenge screen, and pressed beeswax memory cells](design/woodland-storybook.png)

Warm cream, painted gouache, and pine-green controls. The bear is a patient, slightly wry companion with a broad muzzle and moss neckerchief. The honeycomb uses pressed wax with engraved memory symbols.

### Trail Field Guide

![Trail Field Guide board with a black bear rendered as a linocut, a field-guide challenge screen, and embossed honeycomb stamps](design/trail-field-guide.png)

Bone paper, spruce ink, sparse contour lines, and rust-orange accents. The satchel-wearing bear is curious and practical. The screen uses strong editorial rules and the honeycomb gathers ink stamps like marks in a field notebook.

## Companion and voice

The bear is observant and quietly funny. A greeting can be as short as “One question is plenty.” For an easier step, “Try it out loud first.” On a return after time away, “Good to see you. Want a little step today?” The bear responds to what the person chose, especially when they make a step smaller or decide to try again. Save dialogue for a greeting, a helpful nudge, or a response to an outcome. The same base poses should read clearly as a small greeting, listening, and a subdued celebration.

## Draft tokens

These rows record the original concept palettes and type choices.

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
- **Window Seat finish.** Use amber (`#DB9D49`) and rain blue (`#A6BECF`) for the cell faces, ink (`#332333`) for symbols, and plum (`#572643`) for the selected border. Keep the contrast of those marks over the lightest and darkest parts of the cell texture. Journey icons and labels carry the meaning.
- **Interaction.** Show a readable neighborhood around the selected cell on small screens. Offer labeled **Older** and **Newer** controls when there are more experiences than fit, with the chronological **List** available without a gesture. Center on the latest completed experience by default and keep selection when opening and returning from a detail.
- **Prototype plan.** Use SVG for stable cell geometry and style. Test native touch and accessibility targets over the shapes on both platforms. Label targets with the challenge, journey, and date, and keep the selected state available to VoiceOver and TalkBack. Verify empty, single-cell, and large collections, plus narrow screens, large text, and reduced motion.

## Reacticx controls

- **Button.** The honey-gold actions, journey and pace choices, and hive memory links use Reacticx’s press-scale motion. Controls keep their button, link, or radio role and skip scaling when Reduce Motion is on. [Reacticx Button source](https://github.com/rit3zh/reacticx/blob/ca19ee82ee4ae29da5892f97452ec0b60549d65a/src/components/base/button/index.tsx)
- **Segmented Control.** Hive uses Reacticx’s moving selection indicator for Comb and List. The control measures its available width, uses labeled tabs, and follows the system Reduce Motion preference. [Reacticx Segmented Control source](https://github.com/rit3zh/reacticx/blob/ca19ee82ee4ae29da5892f97452ec0b60549d65a/src/components/organisms/segmented-control/index.tsx)

The adapted source and [MIT license](../src/components/reacticx/LICENSE) are checked in together.

## Prototype review

Read the first-run wireframes as a new user taking the smaller step. Follow that step through **I tried**, **Later**, and **Finish saving**. For a completed challenge, check that the comb and List lead to the same memory.

The five-minute default, sign-in on first save, and private attempt history remain working assumptions for the prototype. Phase 2 is pending separate approval. [Development roadmap](ROADMAP.md)

<details>
<summary>Concept board prompts</summary>

The boards were created with the built-in image generation tool. Each prompt combines the common brief with one direction below.

> Use case: ui-mockup. Create a wide landscape design-review board for Bearly There, a calm mobile app about taking one small real-world step. Art-direction proof for adults. Use a refined, editorial three-part layout on a single shared background: a generous bear character study on the left, one front-facing flat mobile challenge screen at center, and a tactile memory honeycomb study on the right. Present all three prominently, with ample margins. Keep the character design consistent between the large study and the phone. In the phone, show clear reading order and whitespace, with the exact text “Ask one small question”, “2–5 min”, “Ask someone you know how their day is going.”, and “Make it smaller”. Add no other app copy. At right, depict a meaningful, irregular cluster of six or so hexagonal memory cells grown from the center, with a speech mark or leaf or small landmark in selected cells and an outlined selected hex. Leave away scores, streaks, padlocks, prizes, logos, extra captions, and watermarks. Large direction title at the top, only as supplied.

> Title “Woodland Storybook”. Warm oat paper, honey ochre, chestnut, and pine green. A softly rounded cinnamon bear with a broad muzzle, a moss-green neckerchief and a small asymmetrical ear silhouette sits near a fern at the edge of a woodland clearing. Matte gouache and dry colored pencil with quiet, daylight warmth. Natural bear proportions and a droll, kindly glance. Use a bookish serif heading and a clean readable sans body, dark brown ink, a pale paper surface, and one deep pine primary action. Build the irregular honeycomb from thin layered golden beeswax shapes with pressed symbol marks and clean edges. Keep all text on an untextured surface.

> Title “Trail Field Guide”. Uncoated bone paper, deep spruce, umber and one rust-orange accent. An independent small black bear with one tan cheek patch and a canvas shoulder satchel walks in profile, glancing back. Bold hand-carved linocut, visible hatch marks, sparse topographic linework outside the reading area. Flat field-guide spread, ink rules and one simple action, with an editorial serif heading and sans body. Turn the honeycomb into an asymmetrical inset of embossed field stamps, with a sturdy outlined active hex and clear central symbols. Keep the cream phone surface quiet and text highly legible.

> Title “Window Seat”. Soft rain-blue, warm ivory, plum ink and amber. A shaggy slate-blue bear with a pale muzzle and a rust knit scarf sits near a broad window in a quiet room. Handmade cut-paper collage with torn edges, spare geometric shapes, dusk light and a single warm pool of light. Use a humanist sans heading and body, a light ivory phone surface with plum ink and a solid plum primary action. Make the honeycomb a growing irregular mosaic of translucent amber and dusty blue glass hexes with etched symbols, like a few memories gathering light. Keep generous air around the screen and reserve texture for illustrations.

</details>

## Window Seat prototype illustration

The [Window Seat illustration](../assets/window-seat.png) appeared on welcome and Today in the earlier prototype. It was adapted from the approved Window Seat concept board using the built-in image generation tool.

That design used a width-driven 16:9 frame so the bear’s face and scarf stayed in view. Today placed the greeting above the frame with a full-width plum action for the next step. Returning after a completion showed the challenge title and its honeycomb cell.

<details>
<summary>Prototype illustration prompt</summary>

> Use case: identity-preserve, editorial illustration for the Today screen of Bearly There. Edit the supplied Window Seat concept board into one wide, edge-to-edge cut-paper illustration. Retain the bear identity from the scene and turnarounds at left: a softly shaggy slate-blue bear, dark little round eyes, pale cream oval muzzle, wide round ears and a thick muted rust scarf. Retain the quiet apartment window during a blue-violet rain at dusk, yellow lamp and familiar neighborhood windows. Recompose the vignette as a 16:9 landscape cropped comfortably for a mobile card, with the bear on the left half and the rainy window across the right half. Keep the bear's eyes, muzzle and scarf close to the central horizontal band so they stay readable if the scene is slightly cropped at top or bottom. Use restrained warm reflected light and authentic hand-cut paper layers with subtle fiber and torn edges. The bear looks slightly toward the viewer with a quiet, dry smile. Use original scene only as reference, and remove the board's heading, mock phone, text, studies and honeycomb. Full bleed artwork to all four edges, no layout frames, lettering, logo, borders, or watermark.

</details>
