const reasons = [
  {
    id: 'verified',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: '100% Fotografer Terverifikasi',
    desc: 'Semua fotografer telah melalui seleksi ketat—penilaian kualitas portofolio hingga keaslian identitas.',
  },
  {
    id: 'transparent',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Harga Transparan',
    desc: 'Tidak ada biaya siluman. Harga yang kamu lihat saat booking adalah harga yang kamu bayar.',
  },
  {
    id: 'secure',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Sistem Pembayaran Aman',
    desc: 'Pembayaran ditampung di rekening bersama LensMate dan diteruskan ke fotografer setelah hasil foto diterima.',
  },
  {
    id: 'guarantee',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 6l-10 7L2 6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Garansi Penggantian',
    desc: 'Fotografer berhalangan hadir? Kami siapkan fotografer pengganti dengan kualitas setara secara gratis.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 md:py-36 bg-[#0a0a0a] relative overflow-hidden">
      {/* Decorative large text bg */}
      <div
        style={{ fontFamily: '"Playfair Display", serif' }}
        className="absolute -top-10 left-0 text-[180px] font-black text-white/[0.02] leading-none select-none pointer-events-none whitespace-nowrap"
      >
        WHY US
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-20 relative z-10">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-5">
            <span className="block w-8 h-px bg-white/40" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#787872]">Keunggulan</span>
          </div>
          <h2
            style={{ fontFamily: '"Playfair Display", serif' }}
            className="text-4xl md:text-5xl font-bold text-white leading-tight"
          >
            Mengapa Memilih <br />
            <em className="italic font-normal text-[#b0b0aa]">LensMate?</em>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10">
          {reasons.map((r) => (
            <div
              key={r.id}
              id={`reason-${r.id}`}
              className="group bg-[#0a0a0a] p-10 hover:bg-[#111110] transition-colors duration-400"
            >
              <div className="text-white/50 group-hover:text-white mb-5 transition-colors duration-300 w-fit">
                {r.icon}
              </div>
              <h3
                style={{ fontFamily: '"Playfair Display", serif' }}
                className="text-xl font-bold text-white mb-3"
              >
                {r.title}
              </h3>
              <p className="text-[#787872] text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
