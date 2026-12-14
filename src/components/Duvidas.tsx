import { useState } from 'react'
import { MapPin, Minus, Plus } from 'lucide-react'
import { DUVIDAS } from '../lib/conteudo'
import { CHALE } from '../lib/config'

export function Duvidas() {
  const [aberta, setAberta] = useState<number | null>(0)

  return (
    <section id="duvidas" className="bg-noite py-20 sm:py-28">
      <div className="limite grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="display titulo-secao text-claro">Dúvidas</h2>
          <p className="mt-5 max-w-[34ch] text-base text-claro/70">
            O que os hóspedes costumam perguntar antes de reservar.
          </p>
          <a
            href={CHALE.mapa}
            target="_blank"
            rel="noreferrer"
            className="botao botao-contorno mt-7"
          >
            <MapPin aria-hidden="true" className="h-4 w-4" />
            Como chegar
          </a>
        </div>

        <ul className="divide-y divide-claro/15 border-y border-claro/15 lg:col-span-7 lg:col-start-6">
          {DUVIDAS.map((item, indice) => {
            const estaAberta = aberta === indice
            return (
              <li key={item.pergunta}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setAberta(estaAberta ? null : indice)}
                    aria-expanded={estaAberta}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="display text-xl text-claro sm:text-2xl">{item.pergunta}</span>
                    <span className="shrink-0 text-alvorada">
                      {estaAberta ? (
                        <Minus aria-hidden="true" className="h-5 w-5" />
                      ) : (
                        <Plus aria-hidden="true" className="h-5 w-5" />
                      )}
                    </span>
                  </button>
                </h3>
                {estaAberta && (
                  <p className="max-w-[58ch] pb-6 pr-8 text-base leading-relaxed text-claro/75">
                    {item.resposta}
                  </p>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
