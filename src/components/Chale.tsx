import { BANHEIRO, ENXOVAL, ESCADA, F03, F04, F05, F06, SALA } from '../lib/fotos'
import { EXPERIENCIAS } from '../lib/conteudo'
import { Foto, FotoComLegenda } from './Foto'
import { useGaleria } from './Galeria'

const DETALHES = [SALA, ESCADA, BANHEIRO, ENXOVAL]

export function Chale() {
  const { abrir } = useGaleria()

  return (
    <section id="chale" className="bg-neblina py-20 text-noite sm:py-28">
      <div className="limite">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Foto foto={F03} moldura="aspect-[4/5]" className="lg:col-span-4" />
          <div className="lg:col-span-8">
            <h2 className="display max-w-[18ch] text-[clamp(2rem,4.4vw,3.6rem)]">
              Um chalé para ficar sem pressa.
            </h2>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-noite/80">
              Jacuzzi com hidromassagem, lareira, enxoval completo e cortinas blackout.
            </p>
            <Foto
              foto={F04}
              moldura="aspect-[3/2]"
              className="mt-8"
              onClick={() => abrir([F03, F04], 1)}
            />
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10 sm:mt-24">
          <Foto
            foto={F05}
            moldura="aspect-[4/5]"
            className="lg:col-span-5"
            onClick={() => abrir([F05, F04, F06], 0)}
          />
          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="display max-w-[16ch] text-[clamp(1.8rem,3.6vw,3rem)]">
              Cozinhe o que quiser, quando quiser.
            </h3>
            <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-noite/80">
              Cozinha completa, com cooktop, forno, micro-ondas, air fryer e frigobar.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10 sm:mt-24">
          <div className="lg:col-span-5">
            <h3 className="display max-w-[14ch] text-[clamp(1.8rem,3.6vw,3rem)]">
              Sessão de cinema no mezanino.
            </h3>
            <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-noite/80">Com retroprojetor.</p>
          </div>
          <Foto
            foto={F06}
            moldura="aspect-[3/2]"
            className="lg:col-span-7"
            onClick={() => abrir([F06, F05, F04], 0)}
          />
        </div>

        <div className="mt-20 sm:mt-28">
          <h2 className="display text-[clamp(1.8rem,4vw,3.2rem)]">O espaço, em detalhes</h2>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {DETALHES.map((foto, indice) => (
              <FotoComLegenda
                key={foto.id}
                foto={foto}
                moldura="aspect-[4/5]"
                onClick={() => abrir(DETALHES, indice)}
                className="min-w-0"
              />
            ))}
          </div>
        </div>

        <div id="experiencias" className="mt-16 scroll-mt-[84px] border-t border-noite/20 pt-10 sm:mt-24">
          <h2 className="display text-[clamp(1.8rem,4vw,3.2rem)]">Experiências</h2>
          <ul className="mt-8 grid gap-x-12 gap-y-7 sm:grid-cols-2">
            {EXPERIENCIAS.map((item) => (
              <li key={item.titulo} className="border-t border-noite/20 pt-4">
                <p className="display text-xl sm:text-2xl">{item.titulo}</p>
                <p className="mt-1 max-w-[40ch] text-base text-noite/75">{item.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
