# Photos

## Rules the person asked for
- Import public photos from the links they gave (Google Sites page of the chalet, Booking, Airbnb, Instagram) "se não tiver alguma foto à altura pra alguma seção, me peça que baixo do Instagram".
- The couple's photo they attached must be used centred and cropped; they warned it is low resolution and carries a watermark, and offered the original later.
- No AI-generated, no stock, no drawn substitutes for a missing photo.
- When a real photo is missing, keep the space for it in the right proportion and mark it with code, description and suggested size, so the layout does not change when the file arrives.
- There is no 360° camera image: the "A vista" section shows one real photo of the view instead of a panorama, and the photo must be an appropriate one (a view of the serra, not the same picture as the cover).

## What is in the app
- 15 real photos from the owners' public site, stored in `public/img/` (couple on the deck at sunset, living room, kitchen, table set, fireplace, bedroom, bedroom with veranda, glass doors, projector mezzanine twice, jacuzzi, bathroom, folded linen, staircase).
- The attached couple photo became `public/img/casal.png` and is cropped in CSS (the white margins around it are part of the file).
- The couple at sunset (`img/casal-vista.jpg`) appears only on the cover; "A vista" uses `img/sala.jpg` — the room with the wide glass door open to the serra — cropped to the door so the green hills and the deck show, with no people.
- Reserved slots still empty, shown as a dashed block with code: F09 fogo de chão (4:3), F12 deck e rede (3:2). Also missing: the night sky photo and the video.
- Each photo carries a short description used as its caption and in the zoom viewer.

## Notes (not asked by the person)
- File names were renamed to Portuguese words for the place each photo shows; the F-codes stay as the brief defined them.
- The 6:1 panorama slot (F02) and its empty marker were removed together with the panorama; the room photo also appears, small, in the chalet detail strip.
- "A vista" kept the same frame for a wide photo of the serra alone, so it can be swapped without touching the layout.

## Where it lives
`src/lib/fotos.ts` (every photo and slot: id, src, alt, ratio, size, description), `src/components/Foto.tsx` (frame, zoom button, empty slot block), `src/components/Galeria.tsx` (full screen viewer), `src/components/Vista.tsx` (cropped photo of the view).
