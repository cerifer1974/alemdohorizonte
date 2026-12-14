import { useState, type FormEvent } from 'react'
import { AVISO_CHALE, CHALE, WHATSAPP_CHALE } from '../lib/config'
import {
  hojeISO,
  linkWhatsApp,
  mensagemConsulta,
  validarConsulta,
  type Consulta,
  type ErrosConsulta,
} from '../lib/whatsapp'

const CAMPO =
  'h-12 w-full border border-claro/25 bg-noite px-3 text-base text-claro outline-none transition-colors focus:border-alvorada'
const ROTULO = 'text-[12px] uppercase tracking-[0.18em] text-claro/65'

export function Datas() {
  const [consulta, setConsulta] = useState<Consulta>({ chegada: '', saida: '', pessoas: '2' })
  const [erros, setErros] = useState<ErrosConsulta>({})
  const [aviso, setAviso] = useState('')
  const hoje = hojeISO()

  function alterar(campo: keyof Consulta, valor: string) {
    setConsulta((atual) => ({ ...atual, [campo]: valor }))
    setErros((atual) => ({ ...atual, [campo]: undefined }))
    setAviso('')
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const novosErros = validarConsulta(consulta, hoje)
    setErros(novosErros)
    if (novosErros.chegada || novosErros.saida) return
    if (!WHATSAPP_CHALE) {
      setAviso(AVISO_CHALE)
      return
    }
    setAviso('')
    window.open(linkWhatsApp(WHATSAPP_CHALE, mensagemConsulta(consulta)), '_blank', 'noopener')
  }

  return (
    <section id="datas" className="bg-serra py-20 sm:py-28">
      <div className="limite grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h2 className="display titulo-secao max-w-[13ch] text-claro">Quando vocês querem vir?</h2>
          <p className="mt-5 max-w-[40ch] text-lg text-claro/85">
            Escolha as datas e fale direto com os anfitriões pelo WhatsApp.
          </p>
          <p className="mt-6 border-t border-claro/20 pt-4 text-sm text-claro/65">
            A disponibilidade é confirmada pelos anfitriões.
          </p>
        </div>

        <form onSubmit={enviar} noValidate className="border border-claro/15 bg-noite/60 p-5 sm:p-7 lg:col-span-6 lg:col-start-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="chegada" className={ROTULO}>
                Chegada
              </label>
              <input
                id="chegada"
                name="chegada"
                type="date"
                value={consulta.chegada}
                min={hoje}
                onChange={(evento) => alterar('chegada', evento.target.value)}
                aria-invalid={Boolean(erros.chegada)}
                aria-describedby={erros.chegada ? 'erro-chegada' : undefined}
                className={`mt-2 ${CAMPO}`}
              />
              {erros.chegada && (
                <p id="erro-chegada" role="alert" className="mt-2 text-sm text-alvorada">
                  {erros.chegada}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="saida" className={ROTULO}>
                Saída
              </label>
              <input
                id="saida"
                name="saida"
                type="date"
                value={consulta.saida}
                min={consulta.chegada || hoje}
                onChange={(evento) => alterar('saida', evento.target.value)}
                aria-invalid={Boolean(erros.saida)}
                aria-describedby={erros.saida ? 'erro-saida' : undefined}
                className={`mt-2 ${CAMPO}`}
              />
              {erros.saida && (
                <p id="erro-saida" role="alert" className="mt-2 text-sm text-alvorada">
                  {erros.saida}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="pessoas" className={ROTULO}>
                Pessoas
              </label>
              <select
                id="pessoas"
                name="pessoas"
                value={consulta.pessoas}
                onChange={(evento) => alterar('pessoas', evento.target.value)}
                className={`mt-2 ${CAMPO}`}
              >
                {[1, 2, 3, 4].map((numero) => (
                  <option key={numero} value={String(numero)}>
                    {numero} {numero === 1 ? 'pessoa' : 'pessoas'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className="botao botao-cobre mt-6 w-full">
            Consultar no WhatsApp
          </button>

          {aviso && (
            <div role="status" className="mt-4 border-l-2 border-alvorada pl-3 text-sm text-claro/80">
              <p>{aviso}</p>
              <a
                href={CHALE.instagram}
                target="_blank"
                rel="noreferrer"
                className="mt-1.5 inline-block font-semibold text-claro underline underline-offset-4 transition-colors hover:text-alvorada"
              >
                Falar com os anfitriões pelo Instagram
              </a>
            </div>
          )}

          <div className="mt-7 border-t border-claro/15 pt-5">
            <p className={`${ROTULO} text-claro/50`}>Mensagem que vai no WhatsApp</p>
            <p className="mt-2 break-words text-sm leading-relaxed text-claro/75">
              {mensagemConsulta(consulta)}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
