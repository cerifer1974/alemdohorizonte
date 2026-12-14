import { useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { buscarSecoes } from '../lib/secoes'

export function Busca({ onFechar }: { onFechar: () => void }) {
  const [termo, setTermo] = useState('')
  const campo = useRef<HTMLInputElement | null>(null)
  const resultados = buscarSecoes(termo)

  useEffect(() => {
    campo.current?.focus()
  }, [])

  useEffect(() => {
    const anterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === 'Escape') onFechar()
    }
    window.addEventListener('keydown', aoTeclar)
    return () => {
      window.removeEventListener('keydown', aoTeclar)
      document.body.style.overflow = anterior
    }
  }, [onFechar])

  function irPara(id: string) {
    onFechar()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Buscar seção da página"
      className="fixed inset-0 z-[65] flex items-start justify-center bg-noite/95 p-4 pt-24 sm:pt-32"
    >
      <div className="w-full max-w-lg border border-claro/20 bg-noite">
        <div className="flex items-center gap-3 border-b border-claro/15 pl-4">
          <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-claro/50" />
          <label htmlFor="busca-secao" className="sr-only">
            Buscar seção da página
          </label>
          <input
            id="busca-secao"
            ref={campo}
            type="search"
            value={termo}
            onChange={(evento) => setTermo(evento.target.value)}
            placeholder="Chalé, noite, datas…"
            autoComplete="off"
            className="h-14 min-w-0 flex-1 bg-transparent text-base text-claro outline-none placeholder:text-claro/40"
          />
          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar busca"
            className="flex h-14 w-12 shrink-0 items-center justify-center text-claro/70 transition-colors hover:text-claro"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <ul className="max-h-[52vh] divide-y divide-claro/10 overflow-y-auto">
          {resultados.map((secao) => (
            <li key={secao.id}>
              <button
                type="button"
                onClick={() => irPara(secao.id)}
                className="flex w-full flex-col items-start gap-0.5 px-4 py-3 text-left transition-colors hover:bg-claro/10"
              >
                <span className="display text-lg text-claro">{secao.rotulo}</span>
                <span className="text-sm text-claro/60">{secao.descricao}</span>
              </button>
            </li>
          ))}
          {resultados.length === 0 && (
            <li className="px-4 py-6 text-sm text-claro/65">
              Nenhuma seção encontrada para “{termo}”. Tente “chalé”, “noite” ou “datas”.
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}
