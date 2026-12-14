import { useState } from 'react'
import { PROPOSTA } from '../lib/conteudo'
import { AVISO_PROPOSTA, WHATSAPP_PROPOSTA } from '../lib/config'
import { linkWhatsApp, MENSAGEM_PROPOSTA } from '../lib/whatsapp'

export function Proposta() {
  const [aviso, setAviso] = useState('')

  function pedirProposta() {
    if (!WHATSAPP_PROPOSTA) {
      setAviso(AVISO_PROPOSTA)
      return
    }
    setAviso('')
    window.open(linkWhatsApp(WHATSAPP_PROPOSTA, MENSAGEM_PROPOSTA), '_blank', 'noopener')
  }

  return (
    <section id="proposta" className="bg-noite pb-20 pt-4 sm:pb-28">
      <div className="limite">
        <div className="border border-claro/15 bg-serra/40 p-6 sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="display max-w-[15ch] text-[clamp(2rem,4.4vw,3.4rem)] text-claro">
                O site completo, pronto para receber hóspedes
              </h2>
              <p className="mt-5 max-w-[42ch] text-lg text-claro/80">
                Esta página é uma prévia conceitual, feita para mostrar como o chalé pode aparecer na
                internet. Publicada, ela vira o endereço de reservas do casal.
              </p>
              <button
                type="button"
                onClick={pedirProposta}
                className="botao botao-cobre mt-8 w-full sm:w-auto"
              >
                Quero o site completo
              </button>
              {aviso ? (
                <p role="status" className="mt-4 border-l-2 border-alvorada pl-3 text-sm text-claro/80">
                  {aviso}
                </p>
              ) : (
                <p className="mt-3 text-sm text-claro/60">
                  {WHATSAPP_PROPOSTA
                    ? 'Abre o WhatsApp com a mensagem pronta.'
                    : 'O botão mostra como falar com quem apresenta a proposta.'}
                </p>
              )}
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-[12px] uppercase tracking-[0.18em] text-claro/55">O que entra no site</p>
              <ul className="mt-4 divide-y divide-claro/15 border-y border-claro/15">
                {PROPOSTA.map((item) => (
                  <li key={item} className="flex gap-4 py-4">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 bg-alvorada" />
                    <span className="text-base leading-relaxed text-claro/85">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
