# Contact and WhatsApp

## Rules the person asked for
- The chalet's WhatsApp number was not informed: keep `WHATSAPP_NUMBER = ""` in the config and never invent a number.
- While the number is empty, the date button validates the fields and shows "Número de WhatsApp a confirmar." instead of opening anything.
- The proposal button must open WhatsApp with a ready text ("Quero o site completo"), announcing the page as a preview and asking about the complete site.

## What the app does now
- Both numbers live in `src/lib/config.ts` (`WHATSAPP_CHALE`, `WHATSAPP_PROPOSTA`) as empty strings with the expected format (country + area + number, digits only).
- With a number, the buttons open `wa.me` with the message already written; without one, each button shows a calm notice instead of opening a contact picker: the form points to the chalet's Instagram, the proposal says the contact will be informed.
- The ready texts: date consultation "Olá! Quero consultar datas no Chalé Além do Horizonte. Chegada: [date]. Saída: [date]. Pessoas: [number]."; proposal "Olá! Vi a prévia do site do Chalé Além do Horizonte e quero conversar sobre o site completo."

## Notes (not asked by the person)
- Filling the numbers is still pending and only the person can supply them.

## Where it lives
`src/lib/config.ts`, `src/lib/whatsapp.ts` (`linkWhatsApp`), `src/components/Datas.tsx`, `src/components/Proposta.tsx`.
