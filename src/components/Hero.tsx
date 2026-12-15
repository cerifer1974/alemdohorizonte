import { useState, useRef, useEffect } from 'react'
import { Play, X, Volume2, VolumeX } from 'lucide-react'
import { F01 } from '../lib/fotos'

const INFO_ITEMS = [
  { titulo: 'Jacuzzi com vista.', texto: 'Com hidromassagem.' },
  { titulo: 'Lareira e fogo de chão.', texto: 'Para as noites da serra.' },
  { titulo: 'Café da manhã incluso.', texto: 'Cesta incluída na diária.' },
]

export function Hero() {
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

  // Hero min-height: max(100svh, 720px)
  // Header reserve: 96px (header) + 24px = 120px
  // Info bar max-height: 130px desktop
  // Video max-height: calc(max(100svh, 720px) - 96px - 130px - 48px) = calc(max(100svh, 720px) - 274px)
  const heroMinHeight = 'max(100svh, 720px)'
  const headerReserve = 120 // 96 + 24
  const infoBarHeight = 130
  const videoGap = 48
  const videoMaxHeight = `calc(${heroMinHeight} - ${headerReserve}px - ${infoBarHeight}px - ${videoGap}px)`

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-noite"
      style={{ minHeight: heroMinHeight }}
    >
      {/* Background photo - lighter treatment, warmer */}
      <div className="absolute inset-0 -z-10">
        {F01.src && (
          <img
            src={F01.src}
            alt={F01.alt}
            fetchPriority="high"
            className="entra-foto h-full w-full object-cover object-[58%_45%]"
            style={{
              filter: 'contrast(1.15) saturate(1.1) brightness(1.05) sepia(0.08) hue-rotate(-5deg)',
            }}
          />
        )}
        {/* Global light overlay ~25% */}
        <div
          className="absolute inset-0"
          style={{
            background: 'rgba(23,29,46,0.25)',
          }}
        />
        {/* Dark gradient only behind text area (left side) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(23,29,46,.65) 0%, rgba(23,29,46,.35) 35%, rgba(23,29,46,.08) 65%, transparent 100%)',
          }}
        />
        {/* Bottom gradient for text legibility */}
        <div
          className="absolute inset-x-0 bottom-0 h-[40vh]"
          style={{ background: 'linear-gradient(to top, rgba(23,29,46,.7), rgba(23,29,46,0))' }}
        />
        {/* Top gradient for header */}
        <div
          className="absolute inset-x-0 top-0 h-24"
          style={{ background: 'linear-gradient(to bottom, rgba(23,29,46,.5), rgba(23,29,46,0))' }}
        />
      </div>

      {/* Content - column structure: header reserve -> central area -> info bar */}
      <div className="limite relative" style={{ minHeight: heroMinHeight, display: 'flex', flexDirection: 'column' }}>
        {/* Header reserve - padding top equal to header height + 24px */}
        <div className="w-full" style={{ paddingTop: `${headerReserve}px` }} />

        {/* Central area - takes remaining space, vertically centers content */}
        <div
          className="flex-1 w-full flex items-center justify-center min-h-0"
          style={{
            maxHeight: `calc(${heroMinHeight} - ${headerReserve}px - ${infoBarHeight}px)`,
          }}
        >
          <div className="w-full lg:grid lg:grid-cols-12 lg:gap-10">
            {/* Left column: Title, description, CTAs */}
            <div className="lg:col-span-8 min-w-0 flex flex-col items-start justify-center">
              <h1
                className="display max-w-[15ch] uppercase text-claro"
                style={{
                  fontSize: 'clamp(56px, 15svh, 140px)',
                  lineHeight: '0.92',
                }}
              >
                <span className="block overflow-hidden">
                  <span className="entra-titulo block">Além do</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="entra-titulo block" style={{ animationDelay: '0.25s' }}>horizonte</span>
                </span>
              </h1>

              <div className="entra-conteudo w-full max-w-[42ch]">
                <p className="mt-6 text-lg text-claro/85 sm:text-xl">
                  Chalé romântico a 1.670 m de altitude, em Bom Repouso, sul de Minas.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href="#datas" className="botao botao-cobre">
                    Consultar datas
                  </a>
                  <a href="#vista" className="botao botao-contorno">
                    Ver a vista
                  </a>
                </div>
              </div>
            </div>

            {/* Right column: Video 9:16 (desktop only) */}
            <div className="hidden lg:block lg:col-span-4 lg:self-center">
              <div className="relative" style={{ width: '100%', maxWidth: '420px', marginLeft: 'auto' }}>
                {/* Video container - 9:16 aspect ratio, max-height calculated */}
                <div
                  className="relative"
                  style={{
                    aspectRatio: '9/16',
                    maxHeight: videoMaxHeight,
                    width: 'auto',
                    maxWidth: '100%',
                  }}
                >
                  {/* Subtle frame - 80% transparent (20% opacity) */}
                  <div className="absolute inset-0 border border-claro/20 pointer-events-none" aria-hidden="true" />

                  {/* Poster image while loading */}
                  {!isLoaded && F01.src && (
                    <img
                      src={F01.src}
                      alt=""
                      className="absolute inset-0 h-full w-full object-contain object-center transition-opacity duration-700"
                      style={{ opacity: isLoaded ? 0 : 1 }}
                      aria-hidden="true"
                    />
                  )}

                  {/* Main video player */}
                  <video
                    ref={videoRef}
                    className="absolute inset-0 h-full w-full object-contain object-center transition-opacity duration-700 bg-noite"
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
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom info bar - desktop: max-height 130px, 3 columns with vertical separators */}
        <div
          className="relative w-full border-t border-alvorada flex-shrink-0"
          style={{ borderTopWidth: '1px', maxHeight: `${infoBarHeight}px` }}
        >
          {/* Desktop: 3 columns with vertical separators - frosted glass */}
          <div className="hidden lg:grid lg:grid-cols-3 lg:grid-flow-col h-full">
            {INFO_ITEMS.map((item, index) => (
              <div
                key={item.titulo}
                className="relative flex flex-col items-center justify-center py-5 px-6 h-full"
                style={{
                  background: 'rgba(255, 255, 255, 0.10)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  borderTop: 'none',
                  borderRight: index < 2 ? '1px solid rgba(233,168,143,0.3)' : 'none',
                  borderRadius: '0',
                }}
              >
                <p className="font-sofia font-bold text-[18px] leading-snug text-claro text-center">
                  {item.titulo}
                </p>
                <p className="mt-2 text-[16px] leading-relaxed text-claro/80 text-center max-w-[200px]">
                  {item.texto}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile: stacked titles only, compact (max 120px total) - frosted glass */}
          <div className="lg:hidden max-h-[120px] overflow-hidden">
            <div className="grid grid-cols-1 gap-0">
              {INFO_ITEMS.map((item, index) => (
                <div
                  key={item.titulo}
                  className="py-4 px-6"
                  style={{
                    background: 'rgba(255, 255, 255, 0.10)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.18)',
                    borderTop: index === 0 ? 'none' : '1px solid rgba(255, 255, 255, 0.18)',
                    borderRadius: '0',
                  }}
                >
                  <p className="font-sofia font-bold text-[14px] leading-snug text-claro text-center">
                    {item.titulo}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile video section - appears below CTAs on mobile */}
      <div className="lg:hidden limite relative pb-12 pt-8 px-5">
        <div className="relative w-full max-w-full mx-auto">
          {/* Subtle frame - 80% transparent (20% opacity) */}
          <div className="absolute inset-0 border border-claro/20 pointer-events-none" aria-hidden="true" />
          
          {/* Video container - 9:16, full width */}
          <div className="relative" style={{ aspectRatio: '9/16' }}>
            {!isLoaded && F01.src && (
              <img
                src={F01.src}
                alt=""
                className="absolute inset-0 h-full w-full object-contain object-center transition-opacity duration-700"
                style={{ opacity: isLoaded ? 0 : 1 }}
                aria-hidden="true"
              />
            )}

            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-contain object-center transition-opacity duration-700 bg-noite"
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