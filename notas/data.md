# Data

- No database and no login: the page is static and nothing is written anywhere. `dados.json` declares no collections and `login: false`.
- No `localStorage` keys either — the page keeps no state across visits.
- Constants: `src/lib/config.ts` (chalet name, place, Instagram, map, the two empty WhatsApp numbers, video URL, the two notices).
- Photos and empty slots: `src/lib/fotos.ts`; files in `public/img/`.
- FAQ, experiences and the proposal list: `src/lib/conteudo.ts`.
- Sections used by the search: `src/lib/secoes.ts` (id, label, description).
- Message, date formatting and validation: `src/lib/whatsapp.ts`, covered by `testes/whatsapp.test.ts`; search covered by `testes/secoes.test.ts`.
