# Visual direction

## Rules the person asked for
- "O visual é importantíssimo": the page must look like a designed product, not a template.
- "Nossa home tem que ser conceitual, fora dos modelos de templates": use the attached Voyager (Discover Japan) screenshot as the base for mood and composition.
- Palette, exactly as written in their brief: night `#171D2E` (main dark background), serra `#2F3A54` (secondary bands), neblina `#C9C4D6` (light section, dark text), alvorada `#E9A88F` (lines, marks, focus, only over dark), cobre `#8F5B25` (main button with white text, the logo colour), claro `#F6F5F8` (text over dark).
- Typography from their brief: titles in a condensed heavy face (they asked for Sofia Sans Extra Condensed 800), body in a plain sans (Sofia Sans 400/700). Only the H1 in capitals; every other heading in normal case. Body at least 18 px, lines up to 65 characters. H1 64 px on the phone up to 148 px on desktop, line-height 0.9.
- Composition: edge-to-edge photography, left alignment, lots of breathing room, square (unrounded) photos, 2 px radius on buttons.
- Explicitly avoid: cream background, serif titles, accenting one word of the title in another colour, small labels above titles, icon grids, repeated equal cards, soft shadows everywhere, decorative gradients, a reveal animation on every section.
- Motion: a single entrance on the cover (photo pulls back from 1.06 to 1, title rises out of a mask); everything else moves only in response to the visitor. Nothing animates under `prefers-reduced-motion`.

## Notes (not asked by the person)
- The condensed display face could not be loaded from a font service under the platform rules; a condensed system stack with heavy weight and tight tracking stands in for it.
- The page is dark by design (the brief only describes a night palette); the light "neblina" band is the only light surface.

## Where it lives
`src/index.css` (colour tokens, `.display`, `.limite`, button styles, entrance animations) and Tailwind classes in every component.
