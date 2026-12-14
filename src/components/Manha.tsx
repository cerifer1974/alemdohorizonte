import { F10, F12, PORTAS } from '../lib/fotos'
import { Foto, FotoVazia } from './Foto'
import { useGaleria } from './Galeria'

export function Manha() {
  const { abrir } = useGaleria()

  return (
    <section id="manha" className="bg-serra py-20 sm:py-28">
      <div className="limite">
        <h2 className="display titulo-secao max-w-[16ch] text-claro">A manhã começa devagar</h2>
        <p className="mt-5 max-w-[58ch] text-lg text-claro/85">
          Cesta de café da manhã inclusa, balanço com vista para as montanhas, rede no deck e um amplo
          gramado cercado.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-12 sm:gap-6">
          <Foto
            foto={F10}
            moldura="aspect-[4/5]"
            className="sm:col-span-5"
            onClick={() => abrir([F10, PORTAS], 0)}
          />
          <div className="grid gap-4 sm:col-span-7 sm:gap-6">
            <Foto foto={PORTAS} moldura="aspect-[3/2]" onClick={() => abrir([F10, PORTAS], 1)} />
            <FotoVazia foto={F12} className="aspect-[16/9]" />
          </div>
        </div>
      </div>
    </section>
  )
}
