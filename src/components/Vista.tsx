import { VISTA_PAISAGEM } from '../lib/fotos'
import { useGaleria } from './Galeria'

export function Vista() {
  const { abrir } = useGaleria()

  return (
    <section id="vista" className="border-t border-claro/10 bg-noite pb-16 pt-20 sm:pb-20 sm:pt-28">
      <div className="limite">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
          <h2 className="display titulo-secao max-w-[14ch] text-claro">A vista</h2>
          <p className="mt-5 max-w-[40ch] text-lg text-claro/80 lg:mt-0 lg:pb-2">
            Daqui dá para ver o sol nascer e se pôr.
          </p>
        </div>
      </div>

      <figure className="relative mt-10 sm:mt-14">
        <button
          type="button"
          onClick={() => abrir([VISTA_PAISAGEM], 0)}
          aria-label="Ampliar a foto da vista"
          className="block w-full cursor-zoom-in"
        >
          <img
            src={VISTA_PAISAGEM.src ?? ''}
            alt={VISTA_PAISAGEM.alt}
            loading="lazy"
            className="h-[69svh] min-h-[420px] w-full object-contain object-center sm:h-[96svh]"
          />
        </button>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(23,29,46,.88) 0%, rgba(23,29,46,.25) 22%, rgba(23,29,46,0) 48%)',
          }}
        />

        <figcaption className="absolute inset-x-0 bottom-0">
          <div className="limite flex flex-wrap items-end justify-between gap-x-6 gap-y-2 pb-5 sm:pb-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-claro/80">
              Bom Repouso, sul de Minas · 1.670 m de altitude
            </p>
            <p className="text-sm text-claro/70">Toque na foto para ampliar</p>
          </div>
        </figcaption>
      </figure>
    </section>
  )
}
