import { useEffect, useState } from 'react'
import { Menu, Search, X } from 'lucide-react'
import { CHALE } from '../lib/config'
import { Busca } from './Busca'

const LINKS = [
  { href: '#vista', rotulo: 'A vista' },
  { href: '#chale', rotulo: 'O chalé' },
  { href: '#noite', rotulo: 'A noite' },
  { href: '#historia', rotulo: 'A história' },
  { href: '#duvidas', rotulo: 'Dúvidas' },
]

export function Header() {
  const [rolou, setRolou] = useState(false)
  const [menuAberto, setMenuAberto] = useState(false)
  const [buscaAberta, setBuscaAberta] = useState(false)

  useEffect(() => {
    function aoRolar() {
      setRolou(window.scrollY > 24)
    }
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  useEffect(() => {
    if (!menuAberto) return
    const anterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = anterior
    }
  }, [menuAberto])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          rolou || menuAberto
            ? 'border-b border-claro/10 bg-noite/95 backdrop-blur-sm'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="limite flex h-[72px] items-center justify-between gap-6">
          <a href="#inicio" className="group flex min-w-0 flex-col justify-center" aria-label="Além do Horizonte, início">
            <span className="display text-[15px] uppercase leading-none tracking-[0.24em] text-claro sm:text-[17px]">
              Além do Horizonte
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.3em] text-claro/60">
              {CHALE.local}
            </span>
          </a>

          <nav aria-label="Seções" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13px] font-semibold uppercase tracking-[0.16em] text-claro/75 transition-colors hover:text-claro"
                  >
                    {link.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setBuscaAberta(true)}
              aria-label="Buscar seção da página"
              className="flex h-11 w-11 items-center justify-center text-claro/80 transition-colors hover:text-claro"
            >
              <Search aria-hidden="true" className="h-5 w-5" />
            </button>
            <a href="#datas" className="botao botao-cobre hidden md:inline-flex">
              Consultar datas
            </a>
            <button
              type="button"
              onClick={() => setMenuAberto(true)}
              aria-label="Abrir menu"
              className="flex h-11 w-11 items-center justify-center text-claro lg:hidden"
            >
              <Menu aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {menuAberto && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-noite lg:hidden">
          <div className="limite flex h-[72px] shrink-0 items-center justify-between">
            <span className="display text-[15px] uppercase leading-none tracking-[0.24em] text-claro">
              Além do Horizonte
            </span>
            <button
              type="button"
              onClick={() => setMenuAberto(false)}
              aria-label="Fechar menu"
              className="flex h-11 w-11 items-center justify-center text-claro"
            >
              <X aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
          <nav aria-label="Seções" className="limite flex flex-1 flex-col justify-center pb-16">
            <ul className="divide-y divide-claro/15 border-y border-claro/15">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuAberto(false)}
                    className="display flex items-center py-3 text-4xl text-claro"
                  >
                    {link.rotulo}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#datas"
              onClick={() => setMenuAberto(false)}
              className="botao botao-cobre mt-8 w-full"
            >
              Consultar datas
            </a>
          </nav>
        </div>
      )}

      {buscaAberta && <Busca onFechar={() => setBuscaAberta(false)} />}
    </>
  )
}
