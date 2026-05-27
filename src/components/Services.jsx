const services = [
  {
    id: 'on-demand',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="13" r="4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    tag: 'Fleksibel',
    title: 'Sewa Fotografer Per Jam',
    subtitle: 'On-Demand',
    description:
      'Butuh fotografer mendadak buat acara tunangan, ulang tahun, atau sekadar street hunting? Sewa fotografer andalanmu dengan sistem tarif per jam yang fleksibel.',
    points: ['Tarif transparan per jam', 'Pesan H-1 tersedia', 'Area seluruh Indonesia'],
  },
  {
    id: 'premium',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    tag: 'Paling Populer',
    title: 'Paket Event Spesial',
    subtitle: 'Premium Packages',
    description:
      'Paket lengkap untuk momen besar seperti Pernikahan (Wedding), Pre-Wedding, dan Wisuda. Sudah termasuk tim fotografer, videografer, editing, hingga cetak album fisik.',
    points: ['Tim fotografer + videografer', 'Full editing profesional', 'Cetak album fisik inklusif'],
  },
  {
    id: 'commercial',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 21h8M12 17v4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 9l3 3 2-2 3 3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    tag: 'Untuk Bisnis',
    title: 'Komersial & Foto Produk',
    subtitle: 'For Business',
    description:
      'Khusus buat para pemilik bisnis lokal atau online shop yang butuh foto katalog produk menarik, food photography, atau profil bisnis perusahaan.',
    points: ['Foto katalog produk', 'Food photography', 'Corporate photoshoot'],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-36 bg-[#0f0f0d]">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-5">
            <span className="block w-8 h-px bg-white/40" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#787872]">Layanan Kami</span>
          </div>
          <h2
            style={{ fontFamily: '"Playfair Display", serif' }}
            className="text-4xl md:text-5xl font-bold text-white leading-tight"
          >
            Solusi Visual untuk <br />
            <em className="italic font-normal text-[#b0b0aa]">Setiap Kebutuhan.</em>
          </h2>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-6">
          {services.map((svc, i) => {
            const isPopular = svc.id === 'premium';
            return (
              <div
                key={svc.id}
                id={`service-${svc.id}`}
                className={`group relative border p-8 transition-all duration-500 cursor-pointer flex flex-col justify-between
                  ${isPopular 
                    ? 'border-white/35 bg-[#141412] md:-translate-y-4 md:scale-[1.04] shadow-[0_15px_45px_rgba(255,255,255,0.06)] hover:border-white/60 hover:bg-[#1b1b19]' 
                    : 'border-white/10 bg-[#0a0a0a] hover:border-white/30 hover:bg-[#111110]'
                  }`}
              >
                <div>
                  {/* Tag */}
                  {isPopular ? (
                    <span className="inline-block text-[10px] font-bold uppercase tracking-[0.25em] text-[#0a0a0a] bg-white px-3.5 py-1.5 mb-6 rounded-sm shadow-[0_2px_10px_rgba(255,255,255,0.15)]">
                      {svc.tag}
                    </span>
                  ) : (
                    <span className="inline-block text-[10px] uppercase tracking-[0.25em] text-[#787872] border border-white/10 px-3 py-1 mb-6 rounded-sm">
                      {svc.tag}
                    </span>
                  )}

                  {/* Icon */}
                  <div className={`mb-5 transition-colors duration-300 ${isPopular ? 'text-white' : 'text-white/60 group-hover:text-white'}`}>
                    {svc.icon}
                  </div>

                  {/* Title */}
                  <h3
                    style={{ fontFamily: '"Playfair Display", serif' }}
                    className="text-xl font-bold text-white mb-1"
                  >
                    {svc.title}
                  </h3>
                  <p className={`text-xs uppercase tracking-wider mb-4 ${isPopular ? 'text-white/60' : 'text-[#787872]'}`}>{svc.subtitle}</p>

                  {/* Divider */}
                  <div className={`h-px mb-5 transition-all duration-500 ${isPopular ? 'w-16 bg-white' : 'w-8 bg-white/20 group-hover:w-16'}`} />

                  {/* Description */}
                  <p className="text-white/85 text-sm leading-relaxed mb-6">{svc.description}</p>
                </div>

                {/* Points & Number Container */}
                <div>
                  {/* Points */}
                  <ul className="space-y-2.5">
                    {svc.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-xs text-[#b0b0aa]">
                        {isPopular ? (
                          <svg className="w-3.5 h-3.5 text-white flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <span className="w-1 h-1 rounded-full bg-white/40 flex-shrink-0" />
                        )}
                        {p}
                      </li>
                    ))}
                  </ul>

                  {/* WhatsApp CTA Button */}
                  {isPopular ? (
                    <a
                      href={`https://wa.me/6281234567890?text=Halo%20LensMate,%20saya%20tertarik%20dengan%20${encodeURIComponent(svc.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 flex items-center justify-center gap-2 bg-white text-[#0a0a0a] text-xs font-semibold py-3 px-4 rounded-sm hover:bg-[#e8e8e4] transition-all duration-300 w-full"
                    >
                      <span>Pesan via WhatsApp</span>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  ) : (
                    <a
                      href={`https://wa.me/6281234567890?text=Halo%20LensMate,%20saya%20tertarik%20dengan%20${encodeURIComponent(svc.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 flex items-center justify-center gap-2 border border-white/20 text-white text-xs font-semibold py-3 px-4 rounded-sm hover:bg-white hover:text-[#0a0a0a] transition-all duration-300 w-full"
                    >
                      <span>Tanya via WhatsApp</span>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  )}

                  {/* Number */}
                  <div
                    style={{ fontFamily: '"Playfair Display", serif' }}
                    className={`absolute top-6 right-6 text-6xl font-black leading-none select-none transition-all duration-300 ${isPopular ? 'text-white/25' : 'text-white/10 group-hover:text-white/20'}`}
                  >
                    0{i + 1}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  )
}
