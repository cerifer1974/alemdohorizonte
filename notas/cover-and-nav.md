# Cover, header and navigation

## Rules the person asked for
- Header: name on the left, links in the centre, a search icon on the right, button "Consultar datas"; transparent over the cover, solid night background after scrolling; full screen menu on the phone that closes when an item is picked.
- Cover: the three items (jacuzzi, fireplace/fire pit, breakfast) as cards with a "SAIBA MAIS →" link to the matching section and a thin progress rule.
- A numbered list on the right side of the cover: 01 O chalé, 02 Experiências, 03 A história.
- Search by section: the icon opens a field that looks through the page's sections and leads to the chosen one.
- Gallery photos open enlarged.

## What the app does now
- The three cards link to O chalé, A noite and A manhã; each link has its own accessible name (Saiba mais sobre o jacuzzi e o chalé, sobre a lareira e o fogo de chão, sobre o café da manhã e a manhã no chalé) so the three do not read the same.
- The 01/02/03 index is hidden on the phone and shown from wide screens, right-aligned over the photo.
- Search covers ten entries (Capa, A vista, O chalé, Experiências, A noite, A manhã, A história, Dúvidas, Consultar datas, O site completo), ignores accents and case, matches all typed words, and navigates with smooth scroll; Escape closes it; empty search lists everything.
- Footer, menu and bottom bar keep the same links; the bottom bar appears only after the cover and disappears while the form is on screen.

## Notes (not asked by the person)
- The original brief said not to copy the reference's numbered side menu, the search icon or equal cards; the approved plan asked for them and a later review required them, so they are in.

## Where it lives
`src/components/Header.tsx`, `src/components/Hero.tsx`, `src/components/Busca.tsx`, `src/lib/secoes.ts`, `src/components/BarraInferior.tsx`.
