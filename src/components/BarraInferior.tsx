import { useEffect, useState } from 'react'

export function BarraInferior() {
  const [depoisDaCapa, setDepoisDaCapa] = useState(false)
  const [formularioVisivel, setFormularioVisivel] = useState(false)

  useEffect(() => {
    function aoRolar() {
      setDepoisDaCapa(window.scrollY > window.innerHeight * 0.9)
    }
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  useEffect(() => {
    const alvo = document.getElementById('datas')
    if (!alvo || typeof IntersectionObserver === 'undefined') return
    const observador = new IntersectionObserver((entradas) => setFormularioVisivel(entradas[0].isIntersecting), {
      threshold: 0.2,
    })
    observador.observe(alvo)
    return () => observador.disconnect()
  }, [])

  if (!depoisDaCapa || formularioVisivel) return null

  return (
    <div className="fixed left-0 right-0 bottom-0 z-40 border-t border-claro/15 bg-noite/95 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm lg:hidden">
      <div className="limite flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <p className="display truncate text-base leading-tight text-claro">Até 4 pessoas</p>
          <p className="truncate text-xs text-claro/65">Café da manhã em cesta incluso</p>
        </div>
        <a href="#datas" className="botao botao-cobre shrink-0 px-4 py-2 text-sm whitespace-nowrap">
          Consultar datas
        </a>
      </div>
    </div>
  )
}
