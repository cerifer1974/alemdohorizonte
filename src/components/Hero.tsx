import { useState, useRef, useEffect } from 'react'
import { ArrowRight, Play, X, Volume2, VolumeX } from 'lucide-react'
import { F01 } from '../lib/fotos'
import { useGaleria } from './Galeria'

const DESTAQUES = [
  {
    titulo: 'Jacuzzi com vista.',
    texto: 'Com hidromassagem.',
    href: '#chale',
    rotulo: 'Saiba mais sobre o jacuzzi e o chalé',
  },
  {
    titulo: 'Lareira e fogo de chão.',
    texto: 'Para as noites da serra.',
    href: '#noite',
    rotulo: 'Saiba mais sobre a lareira e o fogo de chão',
  },
  {
    titulo: 'Café da manhã incluso.',
    texto: 'Cesta incluída na diária.',
    href: '#manha',
    rotulo: 'Saiba mais sobre o café da manhã e a manhã no chalé',
  },
]

export function Hero() {
  const { abrir } = useGaleria()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [hasAudio, setHasAudio] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)
  const modalVideoRef = useRef<HTMLVideoElement>(null)

  // Preload video metadata
  useEffect(() => {
    const video = videoRef.current
    if (video) {
      video.load()
    }
  }, [])

  // Handle video play/pause for modal
  const toggleModalAudio = () => {
    const video = modalVideoRef.current
    if (video) {
      video.muted = !video.muted
      setHasAudio(!video.muted)
    }
  }

  const toggleModalPlay = () => {
    const video = modalVideoRef.current
    if (video) {
      if (video.paused) {
        video.play()
      } else {
        video.pause()
      }
      setIsPlaying(!video.paused)
    }
  }

  const openModal = () => {
    setIsModalOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeModal = () => {
    setIsModalOpen(false)
    document.body.style.overflow = ''
    const video = modalVideoRef.current
    if (video) {
      video.pause()
      video.currentTime = 0
      video.muted = true
      setHasAudio(false)
      setIsPlaying(false)
    }
  }

  // Sync modal video with main video position when opening
  useEffect(() => {
    if (isModalOpen && videoRef.current && modalVideoRef.current) {
      modalVideoRef.current.currentTime = videoRef.current.currentTime
      modalVideoRef.current.play().catch(() => {})
      setIsPlaying(true)
    }
  }, [isModalOpen])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <section id="inicio" className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-noite">
      {/* Background photo with dark treatment */}
      <div className="absolute inset-0 -z-10">
        {F01.src && (
          <img
            src={F01.src}
            alt={F01.alt}
            fetchPriority="high"
            className="entra-foto h-full w-full object-cover object-[58%_45%]"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(170deg, rgba(23,29,46,.55) 0%, rgba(23,29,46,.42) 38%, rgba(23,29,46,.78) 74%, #171d2e 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(23,29,46,.88) 0%, rgba(23,29,46,.55) 42%, rgba(23,29,46,.12) 76%, rgba(23,29,46,.5) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-40"
          style={{ background: 'linear-gradient(to bottom, rgba(23,29,46,.75), rgba(23,29,46,0))' }}
        />
      </div>

      <div className="limite relative pb-8 pt-24 sm:pb-12 sm:pt-32">
        <div className="lg:grid lg:grid-cols-12 lg:gap-10">
          {/* Left column: Title, description, CTAs, highlights */}
          <div className="lg:col-span-8 min-w-0">
            <h1 className="display max-w-[15ch] text-[clamp(3.1rem,11vw,8.75rem)] uppercase text-claro">
              <span className="block overflow-hidden">
                <span className="entra-titulo block">Além do</span>
              </span>
              <span className="block overflow-hidden">
                <span className="entra-titulo block" style={{ animationDelay: '0.25s' }}>horizonte</span>
              </span>
            </h1>

            <div className="entra-conteudo">
              <p className="mt-6 max-w-[42ch] text-lg text-claro/85 sm:text-xl">
                Chalé romântico a 1.670 m de altitude, em Bom Repouso, sul de Minas.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#datas" className="botao botao-cobre">
                  Consultar datas
                </a>
                <a href="#vista" className="botao botao-contorno">
                  Ver a vista
                </a>
                <button
                  type="button"
                  onClick={() => abrir([F01], 0)}
                  className="ml-1 text-xs font-semibold uppercase tracking-[0.16em] text-claro/65 underline-offset-8 transition-colors hover:text-claro hover:underline"
                >
                  Ampliar a foto
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Cinematic video window (desktop only) */}
          <div className="hidden lg:block lg:col-span-4 lg:self-center">
            <div className="relative" style={{ width: '100%', maxWidth: '420px', marginLeft: 'auto' }}>
              {/* Video label */}
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-claro/50 transition-opacity duration-500" style={{ animation: 'entra-conteudo 0.9s 0.85s cubic-bezier(0.2, 0.7, 0.2, 1) both' }}>
                UM OLHAR POR DENTRO
              </p>

              {/* Video container with 4:5 aspect ratio */}
              <div className="relative overflow-hidden" style={{ aspectRatio: '4/5' }}>
                <div className="absolute inset-0 border border-claro/15 transition-colors duration-300 group-hover:border-claro/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-noite/60 via-noite/20 to-transparent pointer-events-none" />

                {/* Poster image while loading */}
                {!isLoaded && F01.src && (
                  <img
                    src={F01.src}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover object-[58%_45%] transition-opacity duration-700"
                    style={{ opacity: isLoaded ? 0 : 1 }}
                    aria-hidden="true"
                  />
                )}

                {/* Main video player */}
                <video
                  ref={videoRef}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700"
                  style={{ opacity: isLoaded ? 1 : 0 }}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/img/casal-vista.jpg"
                  onLoadStart={() => setIsLoaded(false)}
                  onCanPlay={() => setIsLoaded(true)}
                  onError={(e) => {
                    console.warn('Video failed to load:', e)
                    setIsLoaded(true)
                  }}
                  onClick={openModal}
                  aria-label="Vídeo do chalé - clique para ampliar"
                >
                  <source src="/img/video-hero-alem-do-horizonte.mp4" type="video/mp4" />
                </video>

                {/* Play indicator overlay */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    openModal()
                  }}
                  className="absolute inset-0 flex items-center justify-center p-8 transition-opacity duration-300 hover:opacity-100 opacity-0 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-alvorada focus-visible:ring-offset-2 focus-visible:ring-offset-noite"
                  aria-label="Abrir vídeo em tela cheia"
                >
                  <div className="relative z-10">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-claro/10 backdrop-blur-sm border border-claro/20 transition-all duration-300 hover:bg-claro/20 hover:border-claro/40 hover:scale-105">
                      <Play className="h-6 w-6 text-claro ml-1" aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-center text-[11px] font-medium uppercase tracking-[0.15em] text-claro/70">
                      Clique para ampliar
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Destaques (bottom highlights) */}
        <ul className="entra-conteudo mt-9 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4" style={{ animationDelay: '0.7s' }}>
          {DESTAQUES.map((item) => (
            <li
              key={item.titulo}
              className="group border border-claro/20 bg-noite/30 p-4 backdrop-blur-[2px] transition-colors hover:border-claro/40 sm:p-5"
            >
              <p className="display text-xl text-claro sm:text-2xl">{item.titulo}</p>
              <p className="mt-1 text-sm text-claro/70">{item.texto}</p>
              <a
                href={item.href}
                aria-label={item.rotulo}
                className="mt-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-claro/80 transition-colors hover:text-claro"
              >
                Saiba mais
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>
              <span className="mt-3 block h-px w-full bg-claro/20">
                <span className="block h-px w-1/4 bg-alvorada transition-[width] duration-500 group-hover:w-full" />
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile video section - appears below CTAs on mobile */}
      <div className="lg:hidden limite relative pb-12 pt-8 px-5">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-claro/50" style={{ animation: 'entra-conteudo 0.9s 0.85s cubic-bezier(0.2, 0.7, 0.2, 1) both' }}>
          UM OLHAR POR DENTRO
        </p>
        <div className="relative mx-auto max-w-[320px]">
          {/* Subtle frame - 80% transparent (20% opacity) */}
          <div className="absolute inset-0 border border-claro/20 pointer-events-none" aria-hidden="true" />
          
          {/* Video container - fits video's natural aspect ratio */}
          <div className="relative inline-block">
            {!isLoaded && F01.src && (
              <img
                src={F01.src}
                alt=""
                className="block max-w-full h-auto object-contain transition-opacity duration-700"
                style={{ opacity: isLoaded ? 0 : 1 }}
                aria-hidden="true"
              />
            )}

            <video
              ref={videoRef}
              className="block max-w-full h-auto object-contain bg-noite transition-opacity duration-700"
              style={{ opacity: isLoaded ? 1 : 0 }}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/img/casal-vista.jpg"
              onLoadStart={() => setIsLoaded(false)}
              onCanPlay={() => setIsLoaded(true)}
              onError={(e) => {
                console.warn('Video failed to load:', e)
                setIsLoaded(true)
              }}
              onClick={openModal}
              aria-label="Vídeo do chalé - clique para ampliar"
            >
              <source src="/img/video-hero-alem-do-horizonte.mp4" type="video/mp4" />
            </video>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                openModal()
              }}
              className="absolute inset-0 flex items-center justify-center p-8 transition-opacity duration-300 hover:opacity-100 opacity-0 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-alvorada focus-visible:ring-offset-2 focus-visible:ring-offset-noite"
              aria-label="Abrir vídeo em tela cheia"
            >
              <div className="relative z-10">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-claro/10 backdrop-blur-sm border border-claro/20 transition-all duration-300 hover:bg-claro/20 hover:border-claro/40 hover:scale-105">
                  <Play className="h-6 w-6 text-claro ml-1" aria-hidden="true" />
                </div>
                <p className="mt-3 text-center text-[11px] font-medium uppercase tracking-[0.15em] text-claro/70">
                  Toque para ampliar
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Modal for expanded video */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-noite/95 backdrop-blur-sm"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-label="Vídeo ampliado do chalé"
        >
          <div className="relative w-full max-w-4xl max-h-[90vh] mx-4 my-8" onClick={(e) => e.stopPropagation()}>
            {/* Close button */}
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-noite/60 backdrop-blur-sm border border-claro/20 text-claro/70 transition-all duration-200 hover:bg-noite/80 hover:border-claro/40 hover:text-claro focus:outline-none focus-visible:ring-2 focus-visible:ring-alvorada"
              aria-label="Fechar vídeo"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Video container in modal - 16:9 */}
            <div className="relative" style={{ aspectRatio: '16/9' }}>
              <video
                ref={modalVideoRef}
                className="absolute inset-0 h-full w-full object-contain bg-noite"
                autoPlay
                muted={!hasAudio}
                loop
                playsInline
                onClick={(e) => {
                  e.stopPropagation()
                  toggleModalPlay()
                }}
              >
                <source src="/img/video-hero-alem-do-horizonte.mp4" type="video/mp4" />
              </video>

              {/* Modal controls overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-noite/90 via-noite/30 to-transparent">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium uppercase tracking-[0.1em] text-claro/80">
                    UM OLHAR POR DENTRO
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleModalAudio()
                      }}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-noite/60 backdrop-blur-sm border border-claro/20 text-claro/70 transition-all duration-200 hover:bg-noite/80 hover:border-claro/40 hover:text-claro focus:outline-none focus-visible:ring-2 focus-visible:ring-alvorada"
                      aria-label={hasAudio ? 'Mutar áudio' : 'Ativar áudio'}
                      aria-pressed={hasAudio}
                    >
                      {hasAudio ? (
                        <Volume2 className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <VolumeX className="h-5 w-5" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleModalPlay()
                      }}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-alvorada/90 text-noite transition-all duration-200 hover:bg-alvorada focus:outline-none focus-visible:ring-2 focus-visible:ring-alvorada"
                      aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
                    >
                      {isPlaying ? (
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <rect x="6" y="4" width="4" height="16" />
                          <rect x="14" y="4" width="4" height="16" />
                        </svg>
                      ) : (
                        <Play className="h-5 w-5 ml-1" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Keyboard hint */}
          <p className="fixed bottom-6 left-1/2 -translate-x-1/2 text-xs text-claro/40 transition-opacity duration-300 pointer-events-none">
            Pressione ESC para fechar
          </p>
        </div>
      )}
    </section>
  )
}