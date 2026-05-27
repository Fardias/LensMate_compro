const contactItems = [
  {
    id: 'address',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Kantor Pusat',
    value: 'Jl. Lensa Kreatif No. 45, Jakarta Selatan',
    href: null,
  },
  {
    id: 'email',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 6l-10 7L2 6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Email Resmi',
    value: 'halo@lensmate.co.id',
    href: 'mailto:halo@lensmate.co.id',
  },
  {
    id: 'whatsapp',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .98h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'WhatsApp Support',
    value: '0812-3456-7890',
    href: 'https://wa.me/6281234567890',
  },
  {
    id: 'social',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="4" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
      </svg>
    ),
    label: 'Media Sosial',
    value: '@lensmate.id',
    href: '#',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="bg-[#0a0a0a]">
      {/* CTA Banner */}
      <div className="border-t border-b border-white/10 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-20 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#787872] mb-4">Mulai Sekarang</p>
          <h2
            style={{ fontFamily: '"Playfair Display", serif' }}
            className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight"
          >
            Abadikan Momenmu <br />
            <em className="italic font-normal text-[#b0b0aa]">Bersama Fotografer Tepat.</em>
          </h2>
          <a
            id="cta-main-contact"
            href="#services"
            className="inline-flex items-center gap-3 bg-white text-[#0a0a0a] font-semibold px-10 py-4 text-sm tracking-wide hover:bg-[#e8e8e4] transition-all duration-300 group"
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
      </div>

      {/* Footer */}
      <footer className="py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 pb-12 border-b border-white/10">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-white rounded-sm flex items-center justify-center">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="4" fill="#0a0a0a" />
                    <path d="M9 3h6l1.5 3H20a1 1 0 011 1v13a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1h3.5L9 3z" stroke="#0a0a0a" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
                    <circle cx="12" cy="12" r="3.5" stroke="#0a0a0a" strokeWidth="1.5" fill="none"/>
                  </svg>
                </div>
                <span
                  style={{ fontFamily: '"Playfair Display", serif' }}
                  className="text-lg font-bold text-white"
                >
                  LensMate
                </span>
              </div>
              <p className="text-[#a8a8a4] text-xs leading-relaxed mb-4">
                Platform digital marketplace sewa fotografer profesional on-demand di Indonesia.
              </p>
              <p className="text-[#787872] text-xs">PT Lensa Sahabat Digital</p>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h4 className="text-xs uppercase tracking-[0.25em] text-[#a8a8a4] mb-5">Hubungi Kami</h4>
              <ul className="space-y-4">
                {contactItems.map((item) => (
                  <li key={item.id} className="flex items-start gap-3">
                    <span className="text-white/50 flex-shrink-0 mt-0.5">{item.icon}</span>
                    <div>
                      <p className="text-[10px] text-[#a8a8a4] uppercase tracking-wide mb-0.5">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          id={`contact-${item.id}`}
                          className="text-sm text-white/95 hover:text-white transition-colors duration-200"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm text-white/95">{item.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tagline */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.25em] text-[#a8a8a4] mb-5">Tagline</h4>
              <p
                style={{ fontFamily: '"Playfair Display", serif' }}
                className="text-white/85 italic text-base leading-relaxed"
              >
                &ldquo;Abadikan Momen Terbaikmu, Bersama Fotografer Tepat.&rdquo;
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5 pt-8">
            <div className="flex flex-col gap-1.5 text-center md:text-left">
              <p className="text-white/85 text-xs">
                &copy; {new Date().getFullYear()} LensMate (PT Lensa Sahabat Digital). All rights reserved.
              </p>
              <p className="text-white/85 text-[11px] italic">
                *Situs ini merupakan profil usaha fiktif untuk keperluan portofolio (preview company profile only).
              </p>
            </div>
            <p className="text-white/85 text-xs text-center md:text-right">
              Dibuat dengan ❤ untuk fotografer Indonesia
            </p>
          </div>
        </div>
      </footer>
    </section>
  )
}
