import { useEffect, useRef } from 'react'

export default function Hero() {
  const textRef = useRef(null)

  useEffect(() => {
    const el = textRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(30px)'
    setTimeout(() => {
      el.style.transition = 'opacity 1s ease, transform 1s ease'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    }, 200)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero.jpg"
          alt="Fotografer profesional"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
      </div>

      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
        }}
      />

      {/* Content */}
      <div ref={textRef} className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 lg:px-20 py-40">
        {/* Label */}
        <div className="flex items-center gap-3 mb-6">
          <span className="block w-8 h-px bg-white/60" />
          <span className="text-xs uppercase tracking-[0.3em] text-[#b0b0aa] font-medium">
            Platform Fotografer #1 Indonesia
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{ fontFamily: '"Playfair Display", serif' }}
          className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] max-w-4xl mb-6"
        >
          Cari Fotografer <br />
          <em className="italic font-normal text-[#b0b0aa]">Profesional</em> Kini <br />
          Lebih Mudah.
        </h1>

        {/* Sub-headline */}
        <p className="text-base md:text-lg text-white/85 max-w-2xl mb-10 leading-relaxed">
          Dari momen pernikahan, wisuda, hingga foto produk bisnismu—LensMate
          menghubungkanmu dengan ratusan fotografer terverifikasi yang siap
          menyesuaikan <em>budget</em> dan kebutuhanmu.
        </p>

        {/* CTA Buttons */}
        <div>
          <a
            id="cta-cari-fotografer"
            href="#services"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#0a0a0a] font-semibold px-8 py-4 text-sm tracking-wide hover:bg-[#e8e8e4] transition-all duration-300 group"
          >
            Cari Fotografer Sekarang
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-8 sm:gap-14 mt-16 pt-10 border-t border-white/10 max-w-2xl">
          {[
            { num: '500+', label: 'Fotografer Aktif' },
            { num: '12K+', label: 'Sesi Terselesaikan' },
            { num: '4.9★', label: 'Rating Platform' },
          ].map(({ num, label }) => (
            <div key={label}>
              <p
                style={{ fontFamily: '"Playfair Display", serif' }}
                className="text-2xl md:text-3xl font-bold text-white"
              >
                {num}
              </p>
              <p className="text-xs text-[#787872] mt-1 tracking-wide uppercase">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-[10px] text-[#787872] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#787872] to-transparent animate-pulse" />
      </div>
    </section>
  )
}
