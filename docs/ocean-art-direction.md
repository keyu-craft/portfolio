# Static ocean art direction

> Status: Style frame v1 for local review, 2026-11-10. This direction is not yet approved for final production assets.

## Direction statement

The portfolio uses an editorial underwater world to express careful investigation: calm enough to read, tactile enough to feel personal, and precise enough to support enterprise and research work. Watercolour depth and coloured-pencil or crayon grain provide warmth, while the diver remains a quiet guide. Project screenshots, diagrams and research evidence remain visually dominant on case-study pages.

## Visual tokens

| Token | Role | Direction |
| --- | --- | --- |
| Surface light | Orientation | Warm mist and pale blue |
| Descent cyan | Transition | Restrained cyan, never neon |
| Deep navy | Depth and contrast | Dark blue, not pure black |
| Signal aqua | Paths and active markers | Small, high-contrast accents |
| Coral | Decisions and calls to action | Sparse use only |
| Paper plane | Reading surface | Warm off-white with strong text contrast |
| Texture | Personal character | Watercolour wash with pencil/crayon grain |

## Reference translated into principles

| Reference quality | Portfolio principle |
| --- | --- |
| Full-body underwater pose | Preserve adult proportions and real equipment logic |
| Rock wall and open water | Use one framing edge and one open reading zone |
| Surface light above the diver | Move from orientation at the surface to investigation below |
| Rising bubbles | Add depth and rhythm, not navigation meaning |
| Blue photographic palette | Rebuild as a restrained editorial watercolour system |

## Style frame v1

- Served asset: `/public/images/brand/surface-ocean-style-frame-1440-v1.jpg`
- Private lossless source: `/private/generated/surface-ocean-style-frame-v1.png`
- Reference photo: `/private/references/keyu-diving-reference.jpg`
- Canvas: 1440 px wide website version
- Transfer size: approximately 225 KB
- Role: decorative Surface background
- Accessibility: CSS background with no semantic content; all meaning remains in HTML
- Responsive crop: diver stays toward the right; text remains on a separate high-contrast plane

## Generation brief

Create a wide editorial ocean hero with a calm surface-to-depth transition. Use the supplied photograph only for the diver's full-body pose, adult proportions, equipment arrangement and underwater light. Place the diver on the right third and preserve an uncluttered left reading zone. Use watercolour washes with coloured-pencil and wax-crayon grain. Avoid text, logos, cartoon proportions, invented facial detail, extra divers and decorative clutter.

## Production asset sequence

1. Approve or revise this static style frame.
2. Produce a character model sheet with fixed equipment and proportions.
3. Test one static diver cutout inside the real responsive layout.
4. Separate surface, mid-water, deep-water and foreground layers.
5. Only then create additional poses or sprite animation.

## Accessibility and performance constraints

- Text sits on a stable, high-contrast plane rather than directly on detailed illustration.
- The ocean image is decorative and cannot carry project names or navigation meaning.
- The page remains complete if the asset fails to load.
- Static image loads before any optional animation assets.
- Below-the-fold project evidence is lazy-loaded separately.
- Reduced-motion mode keeps this static frame and removes later parallax or sprite loops.
