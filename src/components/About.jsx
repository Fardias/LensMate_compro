export default function About() {
  return (
    <section id="about" className="py-24 md:py-36 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative order-2 lg:order-1 mb-10">
            <div className="relative">
              <img
                src="/about.jpg"
                alt="Tim fotografer LensMate"
                className="w-full h-[500px] object-cover grayscale"
              />
              {/* Decorative border offset */}
              <div className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full border border-white/10 pointer-events-none" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 left-6 bg-[#1a1a18] border border-white/10 px-6 py-4 z-10">
              <p
                style={{ fontFamily: '"Playfair Display", serif' }}
                className="text-3xl font-bold text-white"
              >
                2024
              </p>
              <p className="text-xs text-[#787872] mt-0.5 uppercase tracking-wide">Didirikan</p>
            </div>
          </div>

          {/* Text Side */}
          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-8 h-px bg-white/40" />
              <span className="text-xs uppercase tracking-[0.3em] text-[#787872]">Tentang Kami</span>
            </div>

            <h2
              style={{ fontFamily: '"Playfair Display", serif' }}
              className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6"
            >
              Lahir dari Sebuah <em className="italic font-normal text-[#b0b0aa]">Keresahan.</em>
            </h2>

            <p className="text-white/85 leading-relaxed mb-8 text-sm md:text-base">
              LensMate lahir dari susahnya mencari fotografer yang terpercaya, punya portofolio
              jelas, dan harganya transparan. Kami adalah platform digital yang menjembatani
              pencari jasa visual dengan fotografer-fotografer berbakat di seluruh Indonesia.
              Kami percaya setiap momen berharga berhak diabadikan dengan kualitas terbaik.
            </p>

            {/* Visi & Misi */}
            <div className="space-y-6">
              <div className="border-l-2 border-white/20 pl-5">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">
                  Visi
                </h3>
                <p className="text-white/85 text-sm leading-relaxed">
                  Platform penyedia jasa dokumentasi visual nomor satu di Indonesia yang
                  memberdayakan fotografer lokal dan memudahkan masyarakat mengabadikan
                  momen berharga mereka.
                </p>
              </div>
              <div className="border-l-2 border-white/20 pl-5">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
                  Misi
                </h3>
                <ul className="space-y-2 text-white/85 text-sm">
                  {[
                    'Sistem kurasi fotografer yang ketat demi menjaga kualitas.',
                    'Transaksi aman, transparan, dan tanpa biaya tersembunyi.',
                    'Membantu fotografer lokal berkembang secara digital.',
                  ].map((m, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-white/85 font-mono text-xs mt-0.5">0{i + 1}</span>
                      <span className="text-white/85">{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
