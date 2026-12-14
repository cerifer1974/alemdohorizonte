import { useState } from 'react'
import { Play, X } from 'lucide-react'
import { CINEMA_2, F06, F08, F09 } from '../lib/fotos'
import { VIDEO_URL } from '../lib/config'
import { Foto, FotoVazia } from './Foto'
import { useGaleria } from './Galeria'

export function Noite() {
  const { abrir } = useGaleria()
  const [videoAberto, setVideoAberto] = useState(false)

  return (
    <section id="noite" className="bg-noite py-20 sm:py-28">
      <div className="limite">
        <h2 className="display titulo-secao max-w-[14ch] text-claro">Quando o sol se vai</h2>
        <p className="mt-5 max-w-[48ch] text-lg text-claro/80">
          Lareira acesa por dentro, fogo de chão do lado de fora.
        </p>

        <div className="relative mt-10 pb-4 sm:pb-24">
          <Foto
            foto={F06}
            moldura="aspect-[16/9]"
            onClick={() => abrir([F06, CINEMA_2, F08], 0)}
          />
          <div className="mt-3 grid grid-cols-2 gap-3 sm:absolute sm:-bottom-0 sm:right-6 sm:mt-0 sm:w-[54%] sm:gap-4 lg:right-10 lg:w-[46%]">
            <Foto foto={F08} moldura="aspect-[4/3]" onClick={() => abrir([F06, CINEMA_2, F08], 2)} />
            <FotoVazia foto={F09} className="aspect-[4/3]" />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-claro/15 pt-8 lg:mt-20 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="display text-2xl text-claro sm:text-3xl">O chalé à noite, em vídeo</p>
            <p className="mt-2 max-w-[52ch] text-base text-claro/70">
              A seção reservada ao filme do chalé: lareira acesa, mezanino iluminado e o céu da serra pela
              janela.
            </p>
          </div>
          <button type="button" onClick={() => setVideoAberto(true)} className="botao botao-contorno shrink-0">
            <Play aria-hidden="true" className="h-4 w-4" />
            Assistir
          </button>
        </div>
      </div>

      {videoAberto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Vídeo do chalé"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-noite/95 p-4"
        >
          <div className="w-full max-w-3xl border border-claro/20 bg-noite p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <p className="display text-2xl text-claro sm:text-3xl">O filme do chalé</p>
              <button
                type="button"
                onClick={() => setVideoAberto(false)}
                aria-label="Fechar vídeo"
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-claro/25 text-claro transition-colors hover:border-claro hover:bg-claro/10"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            {VIDEO_URL ? (
              <video src={VIDEO_URL} controls autoPlay className="mt-5 aspect-video w-full bg-black" />
            ) : (
              <div className="mt-5">
                <div className="flex aspect-video w-full items-center justify-center border border-dashed border-alvorada/60 bg-serra px-6 text-center">
                  <p className="max-w-[42ch] text-sm text-claro/85">
                    O vídeo ainda não foi enviado. Quando o arquivo (ou o link do Instagram) chegar, ele entra
                    aqui no lugar desta janela — sem mudar o resto da página.
                  </p>
                </div>
                <p className="mt-4 text-sm text-claro/60">
                  Enquanto isso, as fotos da noite mostram o mezanino, a lareira e o fogo de chão.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
