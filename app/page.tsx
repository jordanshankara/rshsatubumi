import Link from "next/link";

const WA_LINK = "https://wa.me/628166772250";

const services = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    ),
    title: "Quantum Scanning",
    badge: "Tes Kesehatan",
    desc: "Deteksi kelemahan tubuh secara cepat, akurat, dan tanpa radiasi menggunakan teknologi Magnetic Resonance Modulation.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Divya Aushadh",
    badge: "Neo Zen Reiki",
    desc: "Pengobatan menggunakan energi alam untuk meningkatkan aliran energi ke seluruh tubuh dan membantu proses penyembuhan alami.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Sehat dalam Sekejap",
    badge: "Program Cepat",
    desc: "Teknik detoksifikasi, pola makan sehat, dan keseimbangan tubuh-pikiran yang mudah diterapkan dalam waktu singkat.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    title: "7 Hari Menuju Sehat",
    badge: "Program Ekslusif",
    desc: "Detoks alami, pola makan bergizi, meditasi, dan aktivitas fisik untuk penyembuhan tubuh dan pikiran secara holistik.",
  },
];

const stats = [
  { value: "GRATIS", label: "Konsultasi Perdana" },
  { value: "15+", label: "Tahun Pengalaman" },
  { value: "1000+", label: "Pasien Terlayani" },
  { value: "95%", label: "Tingkat Kepuasan" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="gradient-hero relative overflow-hidden min-h-[88vh] flex items-center py-20 px-4">
        {/* Decorative blobs */}
        <div className="blob absolute -top-32 -right-32 w-[500px] h-[500px] bg-green-300/35" />
        <div className="blob absolute -bottom-20 -left-20 w-96 h-96 bg-emerald-400/25" />
        <div className="blob absolute top-1/2 left-1/3 w-72 h-72 bg-lime-300/20" />

        <div className="max-w-7xl mx-auto w-full relative">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            {/* Left: Text */}
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6 text-sm font-semibold text-[#1a6b2f]">
                <span>🌿</span>
                <span>Holistik &amp; Alami — Tubuh, Pikiran &amp; Jiwa</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0d3d1a] leading-[1.1] mb-5">
                Rumah Sehat<br />
                <span className="text-[#1a6b2f]">Holistik</span><br />
                Satu Bumi
              </h1>

              <p className="text-gray-500 text-xs sm:text-sm mb-2 font-medium">
                Dibawah Naungan Yayasan Manusia Sehat Anand Krishna
              </p>
              <p className="text-gray-700 text-lg sm:text-xl mb-8 leading-relaxed max-w-lg">
                Perjalanan menuju kesehatan sejati yang menyentuh tubuh, pikiran, dan jiwa — dengan pendekatan holistik alami.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/tentang-kami"
                  className="px-8 py-3.5 bg-[#1a6b2f] text-white font-semibold rounded-xl hover:bg-[#0d3d1a] transition-all shadow-[0_4px_16px_rgba(26,107,47,0.35)] hover:shadow-[0_8px_24px_rgba(26,107,47,0.45)] hover:-translate-y-0.5"
                >
                  Pelajari Selengkapnya
                </Link>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3.5 bg-[#f97316] text-white font-semibold rounded-xl hover:bg-[#ea6d0a] transition-all shadow-[0_4px_16px_rgba(249,115,22,0.35)] hover:shadow-[0_8px_24px_rgba(249,115,22,0.45)] hover:-translate-y-0.5"
                >
                  Konsultasi Offline Gratis!
                </a>
              </div>
            </div>

            {/* Right: Glass Visual Panel */}
            <div className="lg:col-span-2 relative">
              <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
                {/* Inner blob */}
                <div className="blob absolute -top-10 -right-10 w-48 h-48 bg-green-200/50" />

                {/* Central visual */}
                <div className="relative text-center mb-6">
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#2d9348] to-[#52c273] flex items-center justify-center mx-auto shadow-[0_8px_32px_rgba(45,147,72,0.4)]">
                    <svg className="w-14 h-14 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 2-13.26 6.41L6 8l-1.5-3.5A.79.79 0 003.1 4L2 5.1c.18.18 8 8 15 2.9z"/>
                    </svg>
                  </div>
                  <p className="mt-3 font-bold text-[#0d3d1a] text-lg">Kesehatan Holistik</p>
                  <p className="text-sm text-gray-500">Body • Mind • Soul</p>
                </div>

                {/* Floating stat chips */}
                <div className="grid grid-cols-1 gap-3">
                  <div className="glass-dark rounded-2xl px-4 py-3 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#2d9348]/80 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-bold text-lg leading-none">15+</p>
                      <p className="text-green-300 text-xs">Tahun Pengalaman</p>
                    </div>
                  </div>

                  <div className="glass-dark rounded-2xl px-4 py-3 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#f97316]/80 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-bold text-lg leading-none">1000+</p>
                      <p className="text-green-300 text-xs">Pasien Terlayani</p>
                    </div>
                  </div>

                  <div className="glass-dark rounded-2xl px-4 py-3 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#1a6b2f]/80 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-bold text-lg leading-none">95%</p>
                      <p className="text-green-300 text-xs">Tingkat Kepuasan</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INFO BAR */}
      <section className="relative -mt-1 px-4 py-5" style={{ background: "rgba(13,61,26,0.92)", backdropFilter: "blur(8px)" }}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-8 text-sm">
          <div className="flex items-center gap-3 text-green-100">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <svg className="w-4 h-4 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <span>Jl. Raya Bukit Pelangi Km. 2, Gadog Ciawi – Bogor</span>
          </div>
          <div className="w-px h-5 bg-white/20 hidden sm:block" />
          <div className="flex items-center gap-3 text-green-100">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <svg className="w-4 h-4 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <span>+62 816-677-225</span>
          </div>
          <div className="w-px h-5 bg-white/20 hidden sm:block" />
          <div className="flex items-center gap-3 text-green-100">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <svg className="w-4 h-4 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span>Senin – Sabtu, 09.00 – 16.00 WIB</span>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="relative py-20 px-4 overflow-hidden bg-white">
        <div className="blob absolute top-0 right-0 w-96 h-96 bg-green-100/60" />
        <div className="blob absolute bottom-0 left-0 w-72 h-72 bg-emerald-100/50" />

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-3">
            <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold">ABOUT US</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Glass stats card */}
            <div className="glass-card rounded-3xl p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0d3d1a] mb-5 leading-snug">
                Perawatan Kesehatan Terbaik untuk Keluarga Anda
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Rumah Sehat Holistik Satu Bumi hadir dengan tim terapis berpengalaman yang berdedikasi membantu Anda mencapai kesehatan secara holistik — menyentuh tubuh, pikiran, dan jiwa.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Terapis Berpengalaman (>15 tahun)",
                  "Pelayanan Nyaman & Berkualitas",
                  "Pendekatan Holistik Alami",
                  "Staf yang Ramah & Profesional",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <div className="w-5 h-5 rounded-full bg-[#2d9348] flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/tentang-kami"
                  className="px-6 py-2.5 border-2 border-[#1a6b2f] text-[#1a6b2f] font-semibold rounded-xl hover:bg-[#1a6b2f] hover:text-white transition-all text-sm text-center"
                >
                  Tentang Kami →
                </Link>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 bg-[#f97316] text-white font-semibold rounded-xl hover:bg-[#ea6d0a] transition-all text-sm text-center shadow-[0_4px_12px_rgba(249,115,22,0.3)]"
                >
                  Konsultasi Gratis!
                </a>
              </div>
            </div>

            {/* Right: Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "15+", label: "Tahun Pengalaman", color: "from-green-500 to-emerald-600" },
                { num: "1000+", label: "Pasien Terlayani", color: "from-orange-400 to-orange-600" },
                { num: "95%", label: "Tingkat Kepuasan", color: "from-teal-500 to-green-600" },
                { num: "7", label: "Program Terapis", color: "from-lime-500 to-green-500" },
              ].map((s) => (
                <div key={s.label} className="glass-card rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mx-auto mb-3`}>
                    <span className="text-white text-xs font-bold">#</span>
                  </div>
                  <p className="text-3xl font-bold text-[#0d3d1a]">{s.num}</p>
                  <p className="text-xs text-gray-500 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="relative py-20 px-4 overflow-hidden" style={{ background: "linear-gradient(135deg, #e8f5e9 0%, #f0fff4 50%, #f1f8e9 100%)" }}>
        <div className="blob absolute top-10 right-10 w-80 h-80 bg-green-200/40" />
        <div className="blob absolute bottom-10 left-10 w-64 h-64 bg-emerald-200/30" />

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-12">
            <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold">SERVICES</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d3d1a] mt-2 mb-3">
              Layanan Pengobatan Kami
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto text-sm">
              Kami menghadirkan berbagai metode penyembuhan holistik yang telah terbukti memberikan manfaat nyata
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <div
                key={i}
                className="glass-card rounded-2xl p-6 hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(13,61,26,0.18)] transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1a6b2f] to-[#52c273] flex items-center justify-center mb-4 text-white shadow-[0_4px_12px_rgba(26,107,47,0.35)] group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <span className="inline-block text-xs font-bold text-[#f97316] bg-orange-50 px-2 py-0.5 rounded-full mb-2 uppercase tracking-wide">
                  {service.badge}
                </span>
                <h3 className="font-bold text-[#0d3d1a] mb-2 text-base">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.desc}</p>
                <Link
                  href="/layanan"
                  className="text-[#1a6b2f] text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all group-hover:text-[#f97316]"
                >
                  Selengkapnya <span>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="relative py-12 px-4 overflow-hidden" style={{ background: "linear-gradient(135deg, #0d3d1a 0%, #1a6b2f 100%)" }}>
        <div className="blob absolute -top-20 right-20 w-72 h-72 bg-green-400/15" />
        <div className="max-w-7xl mx-auto relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="text-center glass-dark rounded-2xl py-6 px-4">
                <p className="text-3xl sm:text-4xl font-bold text-white mb-1">{s.value}</p>
                <p className="text-green-300 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TERAPIS / CTA SECTION */}
      <section className="relative py-20 px-4 overflow-hidden bg-white">
        <div className="blob absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-72 bg-green-100/60" />
        <div className="max-w-7xl mx-auto relative">
          <div className="glass-card rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left: dark green */}
              <div className="relative p-10 overflow-hidden" style={{ background: "linear-gradient(135deg, #0d3d1a 0%, #1a6b2f 100%)" }}>
                <div className="blob absolute -top-10 -right-10 w-48 h-48 bg-green-400/20" />
                <div className="relative">
                  <span className="inline-block text-xs font-bold text-[#f97316] bg-orange-500/20 px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
                    Tim Profesional
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-snug">
                    Terapis Berpengalaman &amp; Bersertifikasi
                  </h2>
                  <p className="text-green-200 mb-6 leading-relaxed text-sm">
                    Tim terapis kami memiliki pengalaman lebih dari 8–20 tahun dengan sertifikasi resmi. Kami berkomitmen untuk membantu Anda mencapai kesehatan holistik yang sejati.
                  </p>
                  <Link
                    href="/tentang-kami"
                    className="inline-block px-6 py-3 bg-white text-[#1a6b2f] font-semibold rounded-xl hover:bg-[#e8f5e9] transition-colors text-sm"
                  >
                    Kenali Tim Kami →
                  </Link>
                </div>
              </div>
              {/* Right: light glass */}
              <div className="p-10 flex flex-col justify-center">
                <span className="inline-block text-xs font-bold text-[#1a6b2f] bg-green-100 px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
                  Mulai Perjalanan Anda
                </span>
                <h3 className="text-xl font-bold text-[#0d3d1a] mb-3">
                  Ingin Memulai Perjalanan Menuju Kesehatan Holistik?
                </h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  Konsultasikan kondisi kesehatan Anda dengan tim kami. Konsultasi pertama gratis, baik secara offline langsung maupun via WhatsApp.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-[#f97316] text-white font-semibold rounded-xl hover:bg-[#ea6d0a] transition-all text-sm text-center shadow-[0_4px_12px_rgba(249,115,22,0.35)]"
                  >
                    Daftar Sekarang!
                  </a>
                  <Link
                    href="/layanan"
                    className="px-6 py-3 border-2 border-[#1a6b2f] text-[#1a6b2f] font-semibold rounded-xl hover:bg-[#1a6b2f] hover:text-white transition-all text-sm text-center"
                  >
                    Lihat Layanan
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BUKU SECTION */}
      <section className="relative py-16 px-4 overflow-hidden" style={{ background: "linear-gradient(135deg, #e8f5e9 0%, #d4edda 100%)" }}>
        <div className="blob absolute top-0 right-0 w-64 h-64 bg-green-300/30" />
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold block mb-3">INSPIRASI</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0d3d1a] mb-4">
            Buku Meditasi, Yoga &amp; Kesehatan Holistik Karya Anand Krishna
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto text-sm">
            Lebih dari 170 judul buku tentang meditasi, yoga, dan pengembangan diri yang telah dibaca jutaan orang.
          </p>
          <Link
            href="/anand-krishna"
            className="inline-block px-8 py-3.5 bg-[#1a6b2f] text-white font-semibold rounded-xl hover:bg-[#0d3d1a] transition-all shadow-[0_4px_16px_rgba(26,107,47,0.3)] hover:-translate-y-0.5"
          >
            Selengkapnya →
          </Link>
        </div>
      </section>
    </>
  );
}
