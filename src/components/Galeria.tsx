import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Foto } from '../lib/fotos'

type Estado = { lista: Foto[]; indice: number } | null

const GaleriaContexto = createContext<{ abrir: (lista: Foto[], indice: number) => void }>({
  abrir: () => {},
})

export function useGaleria() {
  return useContext(GaleriaContexto)
}

export function GaleriaProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado>(null)

  const abrir = useCallback((lista: Foto[], indice: number) => setEstado({ lista, indice }), [])
  const fechar = useCallback(() => setEstado(null), [])
  const mover = useCallback((passo: number) => {
    setEstado((atual) => {
      if (!atual || atual.lista.length === 0) return atual
      const total = atual.lista.length
      return { lista: atual.lista, indice: (atual.indice + passo + total) % total }
    })
  }, [])

  useEffect(() => {
    if (!estado) return
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === 'Escape') fechar()
      if (evento.key === 'ArrowLeft') mover(-1)
      if (evento.key === 'ArrowRight') mover(1)
    }
    window.addEventListener('keydown', aoTeclar)
    return () => {
      window.removeEventListener('keydown', aoTeclar)
      document.body.style.overflow = overflowAnterior
    }
  }, [estado, fechar, mover])

  const fotoAtual = estado ? estado.lista[estado.indice] : null

  return (
    <GaleriaContexto.Provider value={{ abrir }}>
      {children}
      {estado && fotoAtual && fotoAtual.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
          className="fixed inset-0 z-[70] flex flex-col bg-noite/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 text-sm text-claro/70">
            <span className="font-mono text-xs tracking-[0.18em]">
              {estado.indice + 1} / {estado.lista.length}
            </span>
            <button
              type="button"
              onClick={fechar}
              aria-label="Fechar foto ampliada"
              className="flex h-11 w-11 items-center justify-center border border-claro/25 text-claro transition-colors hover:border-claro hover:bg-claro/10"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center py-3">
            <img
              src={fotoAtual.src}
              alt={fotoAtual.alt}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => mover(-1)}
              aria-label="Foto anterior"
              className="flex h-12 w-12 items-center justify-center border border-claro/25 text-claro transition-colors hover:border-claro hover:bg-claro/10"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <p className="min-w-0 flex-1 text-center text-sm text-claro/70">{fotoAtual.descricao}</p>
            <button
              type="button"
              onClick={() => mover(1)}
              aria-label="Próxima foto"
              className="flex h-12 w-12 items-center justify-center border border-claro/25 text-claro transition-colors hover:border-claro hover:bg-claro/10"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </GaleriaContexto.Provider>
  )
}
