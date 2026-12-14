import { CHALE } from '../lib/config'

export function Rodape() {
  return (
    <footer className="border-t border-claro/10 bg-noite py-12">
      <div className="limite flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="display text-xl uppercase leading-none tracking-[0.22em] text-claro sm:text-2xl">
            Além do Horizonte
          </p>
          <p className="mt-2 text-sm text-claro/60">{CHALE.local}</p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-claro/75">
          <a
            href={CHALE.instagram}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-claro"
          >
            Instagram
          </a>
          <a href={CHALE.mapa} target="_blank" rel="noreferrer" className="transition-colors hover:text-claro">
            Como chegar
          </a>
          <a href="#datas" className="transition-colors hover:text-claro">
            Consultar datas
          </a>
        </nav>

        <p className="text-xs text-claro/55 sm:text-right">Prévia conceitual para apresentação.</p>
      </div>
    </footer>
  )
}
