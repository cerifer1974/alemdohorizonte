import { GaleriaProvider } from './components/Galeria'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Vista } from './components/Vista'
import { Chale } from './components/Chale'
import { Noite } from './components/Noite'
import { Manha } from './components/Manha'
import { Historia } from './components/Historia'
import { Duvidas } from './components/Duvidas'
import { Datas } from './components/Datas'
import { Proposta } from './components/Proposta'
import { Rodape } from './components/Rodape'
import { BarraInferior } from './components/BarraInferior'

export default function App() {
  return (
    <GaleriaProvider>
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-cobre focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Ir para o conteúdo
      </a>
      <Header />
      <main>
        <Hero />
        <Vista />
        <Chale />
        <Noite />
        <Manha />
        <Historia />
        <Duvidas />
        <Datas />
        <Proposta />
      </main>
      <Rodape />
      <BarraInferior />
    </GaleriaProvider>
  )
}
