import Link from "next/link";
import Image from "next/image";
import { images } from "@/lib/images";

const WA_LINK = "http://api.whatsapp.com/send?phone=62816677225";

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
    img: images.serviceQScan,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Divya Aushadh",
    badge: "Terapi Energi Alam",
    desc: "Pengobatan menggunakan energi alam untuk meningkatkan aliran energi ke seluruh tubuh dan membantu proses penyembuhan alami.",
    img: images.serviceDivya,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Sehat dalam Sekejap",
    badge: "Program Instan",
    desc: "Teknik detoksifikasi, pola makan sehat, dan keseimbangan tubuh-pikiran yang mudah diterapkan dalam waktu singkat.",
    img: images.serviceSehat,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    title: "7 Hari Menuju Sehat",
    badge: "Program Eksklusif",
    desc: "Detoks alami, pola makan bergizi, meditasi, dan aktivitas fisik untuk penyembuhan tubuh dan pikiran secara holistik.",
    img: images.service7Hari,
  },
];

const stats = [
  { value: "GRATIS", label: "Konsultasi Perdana" },
  { value: "18+", label: "Tahun Pengalaman" },
  { value: "1000+", label: "Pasien Terlayani" },
  { value: "95%", label: "Tingkat Kepuasan" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden min-h-[88vh] flex items-center py-20 px-4">
        {/* Background image */}
        <Image
          src={images.heroBg}
          alt=""
          fill
          className="object-cover object-center"
          priority
          quality={85}
        />
        {/* Gradient overlay — left is dark for text, right fades out */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 via-green-900/75 to-green-800/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-green-950/50 via-transparent to-transparent" />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            {/* Left: Text */}
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 px-4 py-2 rounded-full mb-6 text-sm font-semibold text-green-100">
                <span>🌿</span>
                <span>Holistik &amp; Alami — Tubuh, Pikiran &amp; Jiwa</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-5">
                Rumah Sehat<br />
                <span className="text-green-300">Holistik</span><br />
                Satu Bumi
              </h1>

              <p className="text-green-200/80 text-xs sm:text-sm mb-2 font-medium">
                Dibawah Naungan Yayasan Manusia Sehat Anand Krishna
              </p>
              <p className="text-green-100 text-lg sm:text-xl mb-8 leading-relaxed max-w-lg">
                Perjalanan menuju kesehatan sejati yang menyentuh tubuh, pikiran, dan jiwa — dengan pendekatan holistik alami.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/tentang-kami"
                  className="px-8 py-3.5 bg-white text-[#1a6b2f] font-semibold rounded-xl hover:bg-green-50 transition-all shadow-lg hover:-translate-y-0.5"
                >
                  Pelajari Selengkapnya
                </Link>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3.5 bg-[#f97316] text-white font-semibold rounded-xl hover:bg-[#ea6d0a] transition-all shadow-[0_4px_16px_rgba(249,115,22,0.45)] hover:-translate-y-0.5"
                >
                  Konsultasi Offline Gratis!
                </a>
              </div>
            </div>

            {/* Right: Glass card with person photo */}
            <div className="lg:col-span-2 relative">
              <div className="bg-white/15 backdrop-blur-xl border border-white/30 rounded-3xl p-5 shadow-2xl">
                {/* Person photo */}
                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={images.heroPerson}
                    alt="Terapis RSH Satu Bumi"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-bold text-sm">RSH Satu Bumi</p>
                    <p className="text-green-200 text-xs">Kesehatan Holistik Alami</p>
                  </div>
                </div>

                {/* Floating stat chips */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { val: "18+", label: "Tahun" },
                    { val: "1000+", label: "Pasien" },
                    { val: "95%", label: "Puas" },
                  ].map((s) => (
                    <div key={s.label} className="bg-white/20 backdrop-blur-sm rounded-xl p-2.5 text-center border border-white/20">
                      <p className="text-white font-bold text-base leading-none">{s.val}</p>
                      <p className="text-green-200 text-[10px] mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INFO BAR */}
      <section className="relative px-4 py-5" style={{ background: "rgba(13,61,26,0.95)" }}>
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
            {/* Left: photo + glass overlay */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-[0_8px_40px_rgba(13,61,26,0.18)]">
              <Image
                src={images.aboutPhoto}
                alt="Fasilitas RSH Satu Bumi"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-950/70 via-transparent to-transparent" />
              {/* Glass stats overlay at bottom */}
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-3">
                {[
                  { num: "18+", label: "Tahun Pengalaman" },
                  { num: "1000+", label: "Pasien Terlayani" },
                ].map((s) => (
                  <div key={s.label} className="bg-white/20 backdrop-blur-md rounded-xl p-3 border border-white/30">
                    <p className="text-white font-bold text-xl leading-none">{s.num}</p>
                    <p className="text-green-200 text-xs mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: text */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0d3d1a] mb-5 leading-snug">
                Perawatan Kesehatan Terbaik untuk Keluarga Anda
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Rumah Sehat Holistik Satu Bumi hadir dengan tim terapis berpengalaman yang berdedikasi membantu Anda mencapai kesehatan secara holistik — menyentuh tubuh, pikiran, dan jiwa.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Terapis Berpengalaman (>18 tahun)",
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
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="relative py-20 px-4 overflow-hidden" style={{ background: "linear-gradient(135deg, #e8f5e9 0%, #f0fff4 50%, #f1f8e9 100%)" }}>
        <div className="blob absolute top-10 right-10 w-80 h-80 bg-green-200/40" />
        <div className="blob absolute bottom-10 left-10 w-64 h-64 bg-emerald-200/30" />

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-12">
            <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold">Layanan terapi kami</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d3d1a] mt-2 mb-3">
              Metode Pemulihan Holistik
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto text-sm">
              Kami menghadirkan berbagai metode penyembuhan holistik yang telah terbukti memberikan manfaat nyata
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <div
                key={i}
                className="glass-card rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(13,61,26,0.18)] transition-all duration-300 group"
              >
                {/* Card image */}
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={service.img}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-950/60 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="text-xs font-bold text-white bg-[#f97316] px-2.5 py-1 rounded-full uppercase tracking-wide">
                      {service.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white border border-white/30">
                    {service.icon}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#0d3d1a] mb-2 text-base">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.desc}</p>
                  <Link
                    href="/layanan"
                    className="text-[#1a6b2f] text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all group-hover:text-[#f97316]"
                  >
                    Selengkapnya <span>→</span>
                  </Link>
                </div>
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
          <div className="glass-card rounded-3xl overflow-hidden shadow-[0_8px_40px_rgba(13,61,26,0.12)]">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left: photo + dark overlay */}
              <div className="relative min-h-[360px] overflow-hidden">
                <Image
                  src={images.ctaPhoto}
                  alt="Tim Terapis RSH Satu Bumi"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-green-950/85 via-green-900/70 to-green-800/40" />
                <div className="relative z-10 p-10 h-full flex flex-col justify-center">
                  <span className="inline-block text-xs font-bold text-[#f97316] bg-orange-500/20 px-3 py-1 rounded-full mb-4 uppercase tracking-wide w-fit">
                    Tim Profesional
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-snug">
                    Terapis Berpengalaman &amp; Bersertifikasi
                  </h2>
                  <p className="text-green-200 mb-6 leading-relaxed text-sm">
                    Tim terapis kami memiliki pengalaman lebih dari 18 tahun dengan sertifikasi resmi. Berkomitmen penuh untuk kesehatan holistik Anda.
                  </p>
                  <Link
                    href="/tentang-kami"
                    className="inline-block px-6 py-3 bg-white text-[#1a6b2f] font-semibold rounded-xl hover:bg-[#e8f5e9] transition-colors text-sm w-fit"
                  >
                    Kenali Tim Kami →
                  </Link>
                </div>
              </div>
              {/* Right: light glass */}
              <div className="p-10 flex flex-col justify-center">
                <span className="inline-block text-xs font-bold text-[#1a6b2f] bg-green-100 px-3 py-1 rounded-full mb-4 uppercase tracking-wide w-fit">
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
        <div className="max-w-5xl mx-auto text-center relative">
          <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold block mb-3">INSPIRASI</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0d3d1a] mb-4">
            Buku Kesehatan Holistik — Karya Bapak Anand Krishna
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto text-sm">
            Lebih dari 170 judul buku tentang meditasi, yoga, dan pengembangan diri yang telah dibaca jutaan orang.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { img: "/assets/buku/neo-self.jpg", title: "Neo Self Empowerment" },
              { img: "/assets/buku/kundalini-yoga.jpg", title: "Kundalini Yoga" },
              { img: "/assets/buku/yoga-sutra.jpg", title: "Yoga Sutra Patanjali" },
              { img: "/assets/buku/science-fear.jpg", title: "The Science of Fear Management" },
            ].map((buku) => (
              <div key={buku.title} className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
                <Image
                  src={buku.img}
                  alt={buku.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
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
