import { useState } from 'react'

const testimonials = [
  {
    id: 'rian-salsa',
    name: 'Rian & Salsa',
    role: 'Pasangan Pengantin',
    initials: 'RS',
    stars: 5,
    text: 'Nyari fotografer buat pre-wedding H-7 lewat LensMate ternyata gampang banget. Dapet fotografer yang ramah, pinter nyari sudut foto, dan hasilnya keluar tepat waktu. Sangat merekomendasikan platform ini!',
  },
  {
    id: 'denny-pratama',
    name: 'Denny Pratama',
    role: 'Pemilik Brand Fashion Lokal',
    initials: 'DP',
    stars: 5,
    text: 'Sebagai pelaku UMKM, website ini penyelamat banget. Saya bisa dapet fotografer produk katalog yang sesuai budget dan hasilnya kelihatan kayak brand internasional.',
  },
  {
    id: 'maya-indira',
    name: 'Maya Indira',
    role: 'Ibu Rumah Tangga & Pebisnis',
    initials: 'MI',
    stars: 5,
    text: 'Awalnya ragu pakai platform online buat nyari fotografer, tapi LensMate beneran memudahkan. Semua jelas, harga transparan, dan fotografernya profesional banget!',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section id="testimonials" className="py-24 md:py-36 bg-[#0f0f0d] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="block w-8 h-px bg-white/40" />
              <span className="text-xs uppercase tracking-[0.3em] text-[#787872]">Testimoni</span>
            </div>
            <h2
              style={{ fontFamily: '"Playfair Display", serif' }}
              className="text-4xl md:text-5xl font-bold text-white leading-tight"
            >
              Kata Mereka tentang <br />
              <em className="italic font-normal text-[#b0b0aa]">LensMate.</em>
            </h2>
          </div>

          {/* Dot Navigation */}
          <div className="flex gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                id={`testimonial-dot-${i}`}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => setActive(i)}
                className={`transition-all duration-300 rounded-none ${
                  active === i ? 'w-8 h-1 bg-white' : 'w-4 h-1 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Testimonial Card */}
        <div className="relative">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              id={`testimonial-${t.id}`}
              className={`transition-all duration-500 ${
                active === i
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 translate-y-4 pointer-events-none absolute inset-0'
              }`}
            >
              <div className="border border-white/10 p-8 md:p-12 bg-[#0a0a0a]">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <blockquote
                  style={{ fontFamily: '"Playfair Display", serif' }}
                  className="text-xl md:text-2xl text-white/90 italic leading-relaxed mb-8 max-w-3xl"
                >
                  &ldquo;{t.text}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#1a1a18] border border-white/20 flex items-center justify-center">
                    <span
                      style={{ fontFamily: '"Playfair Display", serif' }}
                      className="text-sm font-bold text-white"
                    >
                      {t.initials}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-[#787872] text-xs mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex gap-3 mt-6 justify-end">
          <button
            id="testimonial-prev"
            aria-label="Previous testimonial"
            onClick={() => setActive((p) => (p === 0 ? testimonials.length - 1 : p - 1))}
            className="w-12 h-12 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all duration-300"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            id="testimonial-next"
            aria-label="Next testimonial"
            onClick={() => setActive((p) => (p === testimonials.length - 1 ? 0 : p + 1))}
            className="w-12 h-12 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all duration-300"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
