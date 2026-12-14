# Sections and texts

## Rules the person asked for
Order and the exact heading of each block:
1. Header — name as text (replaceable by a logo), links A vista, O chalé, A noite, Dúvidas, button "Consultar datas". Transparent at the top, night background once scrolled. On the phone, a full screen menu that closes when an item is chosen.
2. Cover — full screen photo darkened only where the text sits. H1 "Além do horizonte" in two lines. "Chalé romântico a 1.670 m de altitude, em Bom Repouso, sul de Minas." Buttons "Consultar datas" (main) and "Ver a vista" (outlined). At the base, three items split by thin rules: "Jacuzzi com vista. / Com hidromassagem.", "Lareira e fogo de chão. / Para as noites da serra.", "Café da manhã incluso. / Cesta incluída na diária."
3. A vista — a single section with one photo of the view, not a panorama: "Como não temos uma imagem de camera 360, não faz sentido ter a seção neste formato. Faça apenas uma seção com a foto da vista e utilize uma foto apropriada." H2 "A vista", line "Daqui dá para ver o sol nascer e se pôr.", one photo edge to edge, caption "Bom Repouso, sul de Minas · 1.670 m de altitude", tapping the photo opens it enlarged. No drag, no compass, no left/right buttons, no reserved empty slot.
4. O chalé (light "neblina" background) — asymmetric composition alternating sides: F03+F04 H2 "Um chalé para ficar sem pressa." "Jacuzzi com hidromassagem, lareira, enxoval completo e cortinas blackout."; F05 H2 "Cozinhe o que quiser, quando quiser." "Cozinha completa, com cooktop, forno, micro-ondas, air fryer e frigobar."; F06 H2 "Sessão de cinema no mezanino." "Com retroprojetor."
5. A noite — big photo with two smaller ones overlapping at the bottom, H2 "Quando o sol se vai", "Lareira acesa por dentro, fogo de chão do lado de fora."
6. A manhã — H2 "A manhã começa devagar", "Cesta de café da manhã inclusa, balanço com vista para as montanhas, rede no deck e um amplo gramado cercado."
7. Nossa história (light background) — H2 "Um encontro no Caminho da Fé", the couple's text in two columns, signature.
8. Dúvidas — questions that open on touch, separated by lines, kept in a data file. Coffee included (yes, in a basket); up to 4 people; no pets; check-in 14h / check-out 11h; access; Wi-Fi. Button "Como chegar" opening the map in a new tab.
9. Consultar datas — H2 "Quando vocês querem vir?", fields Chegada, Saída, Pessoas (1 to 4), button "Consultar no WhatsApp", notice "A disponibilidade é confirmada pelos anfitriões."
10. Letra final — the sales proposal for the complete site with its own button.
11. Footer — name, "Bom Repouso, MG", Instagram, "Como chegar", "Prévia conceitual para apresentação."
- A fixed bottom bar on the phone with "Consultar datas", respecting the safe area, hidden while the form is on screen.

## Notes (not asked by the person)
- The approved plan also asked for three cards with "SAIBA MAIS →" and a numbered index, a section search and a video player; they were added after review (see notas/cover-and-nav.md) although the original brief said not to copy them.
- The Experiences block and the "O espaço, em detalhes" strip were added inside the chalet section from the brief's own facts.
- The new "A vista" heading, the caption line and the "Toque na foto para ampliar" hint were written for this change: "Gire o horizonte" and the drag instruction no longer made sense once the panorama was dropped.

## Where it lives
One component per section in `src/components/`; the section list used by the search is in `src/lib/secoes.ts`.
