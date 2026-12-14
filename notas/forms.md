# Date consultation form

## Rules the person asked for
- Fields: Chegada, Saída, Pessoas (1 to 4).
- Button "Consultar no WhatsApp".
- Message, exactly: "Olá! Quero consultar datas no Chalé Além do Horizonte. Chegada: [data]. Saída: [data]. Pessoas: [número]."
- Dates in DD/MM/AAAA; empty fields are left out of the message.
- Never accept a check-in in the past, nor a check-out earlier than or equal to the check-in, and explain the error next to the field.
- Notice under the form: "A disponibilidade é confirmada pelos anfitriões."

## What the app does now
- Validation messages: "Escolha uma data a partir de hoje." and "A saída precisa ser depois da chegada."
- The message is previewed under the form as it is being built, before the button is pressed.
- Pessoas defaults to 2 and always appears in the message.
- With no number configured, the button validates and then shows the calm notice (see notas/contact.md).

## Where it lives
`src/lib/whatsapp.ts` (`validarConsulta`, `mensagemConsulta`, `formatarDataBR`, `hojeISO`, `linkWhatsApp`), used by `src/components/Datas.tsx`; tests in `testes/whatsapp.test.ts`.
