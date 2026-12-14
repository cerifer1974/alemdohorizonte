import { Maximize2 } from 'lucide-react'
import type { Foto } from '../lib/fotos'

type Props = {
  foto: Foto
  onClick?: () => void
  className?: string
  /** Altura e recorte da moldura, por exemplo "aspect-[4/5]". */
  moldura?: string
  eager?: boolean
}

export function Foto({ foto, onClick, className, moldura = 'aspect-[4/3]', eager = false }: Props) {
  if (!foto.src) return <FotoVazia foto={foto} className={`${moldura} ${className ?? ''}`} />

  return (
    <figure className={`group relative overflow-hidden bg-serra ${moldura} ${className ?? ''}`}>
      <img
        src={foto.src}
        alt={foto.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      {onClick && (
        <button
          type="button"
          onClick={onClick}
          aria-label={`Ampliar foto: ${foto.descricao}`}
          className="absolute inset-0 flex cursor-zoom-in items-end justify-end bg-noite/0 p-3 transition-colors hover:bg-noite/25 focus-visible:bg-noite/25"
        >
          <span className="flex h-9 w-9 items-center justify-center bg-noite/70 text-claro opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
            <Maximize2 aria-hidden="true" className="h-4 w-4" />
          </span>
        </button>
      )}
    </figure>
  )
}

export function FotoComLegenda({ foto, onClick, moldura, className }: Props) {
  return (
    <div className={`group relative overflow-hidden ${className ?? ''}`}>
      <Foto foto={foto} onClick={onClick} moldura={moldura} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(23,29,46,0.9),rgba(23,29,46,0))] px-4 pb-3 pt-10">
        <p className="text-sm font-bold tracking-[0.02em] text-claro">{foto.descricao}</p>
      </div>
    </div>
  )
}

export function FotoVazia({ foto, className = '' }: { foto: Foto; className?: string }) {
  return (
    <div
      className={`flex flex-col justify-between border border-dashed border-alvorada/60 bg-serra p-4 text-claro/85 sm:p-5 ${className}`}
    >
      <span className="font-mono text-[11px] tracking-[0.22em] text-alvorada">{foto.id}</span>
      <div>
        <p className="max-w-[38ch] text-sm leading-snug">{foto.descricao}</p>
        <p className="mt-1 font-mono text-[11px] text-claro/55">
          {foto.proporcao} · {foto.tamanho}
        </p>
      </div>
    </div>
  )
}
