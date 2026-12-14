export function Historia() {
  return (
    <section id="historia" className="bg-neblina py-20 text-noite sm:py-28">
      <div className="limite grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="lg:col-span-5">
          <figure className="relative aspect-[4/3] overflow-hidden bg-noite">
            <img
              src="img/casal.png"
              alt="Suendder e Eliete, os donos do chalé, sentados no gramado em um dia de sol"
              loading="lazy"
              className="absolute max-w-none"
              style={{ width: '130.7%', left: '-16.3%', top: '-118.6%' }}
            />
          </figure>
          <p className="mt-3 text-sm text-noite/70">Suendder e Eliete, no gramado do chalé.</p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="display max-w-[16ch] text-[clamp(2rem,4.6vw,3.6rem)]">
            Um encontro no Caminho da Fé
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-8">
            <p className="text-lg leading-relaxed text-noite/85">
              Suendder e Eliete são de Bom Repouso e se conheceram no Caminho da Fé, em 2019.
            </p>
            <p className="text-lg leading-relaxed text-noite/85">
              O Além do Horizonte é o lugar que os dois criaram para compartilhar essa vista.
            </p>
          </div>
          <div className="mt-8 border-t border-noite/20 pt-5">
            <p className="display text-2xl">Suendder e Eliete</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.24em] text-noite/60">
              Anfitriões · Bom Repouso, MG
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
