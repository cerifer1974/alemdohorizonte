# Screens

One page, hash anchors only (`#inicio`, `#vista`, `#chale`, `#experiencias`, `#noite`, `#manha`, `#historia`, `#duvidas`, `#datas`, `#proposta`).

- `src/App.tsx` — assembles the page inside the gallery provider, plus a skip link.
- `src/components/Header.tsx` — fixed header, mobile full screen menu, opens the search.
- `src/components/Busca.tsx` — modal search over the page sections.
- `src/components/Hero.tsx` — cover: photo, title, subtitle, buttons, three cards with progress rule, 01/02/03 index.
- `src/components/Vista.tsx` — "A vista": heading, one line, a full-width photo of the view (the room's glass door onto the serra) with the place caption and the zoom hint; the photo opens in the gallery.
- `src/components/Chale.tsx` — three asymmetric chalet blocks, photo detail strip, Experiences list.
- `src/components/Noite.tsx` — big night photo with two overlapping photos, fire pit slot, video button and its modal.
- `src/components/Manha.tsx` — breakfast photo, open doors, deck slot.
- `src/components/Historia.tsx` — cropped couple photo, two column text, signature.
- `src/components/Duvidas.tsx` — accordion of six questions plus "Como chegar".
- `src/components/Datas.tsx` — date form, message preview, notices.
- `src/components/Proposta.tsx` — the complete-site pitch and its button.
- `src/components/Rodape.tsx` — name, place, links, preview disclaimer.
- `src/components/BarraInferior.tsx` — fixed phone CTA, appears after the cover, hides on the form.
- `src/components/Galeria.tsx`, `src/components/Foto.tsx` — zoom viewer and photo frames (also the dashed empty slot).
