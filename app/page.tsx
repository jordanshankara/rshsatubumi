import Link from "next/link";

const WA_LINK = "https://wa.me/628166772250";

const services = [
  {
    title: "Tes Kesehatan - Quantum Scanning",
    desc: "Tes Kesehatan Quantum Scanning (Q-Scan) membantu mendeteksi kelemahan atau gangguan tubuh secara cepat, akurat, dan tanpa radiasi. Dengan teknologi Magnetic Resonance Modulation, Q-Scan memberikan analisis lengkap untuk mencegah penyakit sejak dini. Pilihan tepat untuk menjaga kesehatan optimal Anda!",
  },
  {
    title: "Divya Aushadh (Neo Zen Reiki)",
    desc: "Metode pengobatan menggunakan energi alam atau medan energi di sekitar tubuh untuk membantu meningkatkan aliran energi ke seluruh tubuh sehingga membantu proses penyembuhan alami",
  },
  {
    title: "Sehat dalam Sekejap",
    desc: "Program Khusus yang dirancang untuk membantu Anda memulai langkah awal menuju kesehatan optimal dengan cara praktis dan alami. Dalam waktu singkat, Anda akan diajarkan teknik detoksifikasi, pola makan sehat, dan keseimbangan tubuh-pikiran yang mudah diterapkan. Cocok untuk siapa saja yang ingin merasakan manfaat kesehatan secara cepat dan menyeluruh!",
  },
  {
    title: "PROGRAM EKSLUSIF! - 7 Hari Menuju Sehat Raga & Jiwa",
    desc: "Program yang dirancang untuk membantu Anda mengubah gaya hidup menjadi sehat sejati dan seimbang. Selama 7 hari, Anda akan menjalani detoks alami, pola makan bergizi, meditasi, dan aktivitas fisik yang mendukung penyembuhan tubuh dan pikiran secara holistik.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-[#D8F3DC] py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#40916C] uppercase tracking-widest text-sm font-semibold mb-2">
            selamat datang di
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B4332] mb-3 uppercase leading-tight">
            rumah sehat holistik satu bumi
          </h1>
          <p className="text-[#2D6A4F] text-base sm:text-lg mb-2">
            (Dibawah Naungan Yayasan Manusia Sehat Anand Krishna)
          </p>
          <p className="text-gray-700 text-lg sm:text-xl mb-8">
            Perjalanan Menuju Kesehatan Holistik Secara Alami
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tentang-kami"
              className="px-8 py-3 bg-[#2D6A4F] text-white font-semibold rounded-lg hover:bg-[#1B4332] transition-colors"
            >
              Pelajari Selengkapnya
            </Link>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-white text-[#2D6A4F] font-semibold rounded-lg border-2 border-[#2D6A4F] hover:bg-[#2D6A4F] hover:text-white transition-colors"
            >
              Konsultasi Offline Gratis!
            </a>
          </div>
        </div>
      </section>

      {/* INFO BAR */}
      <section className="bg-[#2D6A4F] text-white py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>Kontak: +62 816-677-225</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Jam Operasional: Senin – Sabtu, 09.00 – 16.00 WIB</span>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-4">
            <span className="text-[#52B788] uppercase tracking-widest text-sm font-semibold">ABOUT US</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1B4332] mb-4">
                Kami Memberikan Perawatan Kesehatan Terbaik untuk Keluarga Anda
              </h2>
              <p className="text-gray-600 mb-6">
                Rumah Sehat Holistik Satu Bumi. Dengan tim terapis yang berpengalaman dan penuh perhatian, kami berdedikasi untuk membantu Anda mencapai kesehatan secara holistik.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-[#2D6A4F] font-bold">✓</span>
                  <span>Terapis yang Berpengalaman (&gt;15 tahun)</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-[#2D6A4F] font-bold">✓</span>
                  <span>Pelayanan yang Nyaman dan Berkualitas</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-[#2D6A4F] font-bold">✓</span>
                  <span>Staf yang ramah</span>
                </li>
              </ul>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/tentang-kami"
                  className="text-[#2D6A4F] font-semibold hover:underline"
                >
                  Baca Selengkapnya →
                </Link>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 bg-[#2D6A4F] text-white font-semibold rounded-lg hover:bg-[#1B4332] transition-colors text-center"
                >
                  Konsultasi Offline Gratis!
                </a>
              </div>
            </div>
            <div className="bg-[#D8F3DC] rounded-2xl p-8 flex items-center justify-center min-h-64">
              <div className="text-center text-[#2D6A4F]">
                <svg className="w-24 h-24 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <p className="font-semibold text-lg">Kesehatan Holistik</p>
                <p className="text-sm opacity-70">Body, Mind & Soul</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#52B788] uppercase tracking-widest text-sm font-semibold">SERVICES</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1B4332] mt-2">
              Layanan Pengobatan Kami
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow border border-gray-100">
                <div className="w-10 h-10 bg-[#D8F3DC] rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-[#2D6A4F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-[#1B4332] mb-2 text-sm leading-tight">{service.title}</h3>
                <p className="text-gray-600 text-xs leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TERAPIS SECTION */}
      <section className="py-16 px-4 bg-[#2D6A4F] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            Terapis Berpengalaman & Bersertifikasi
          </h2>
          <p className="text-[#D8F3DC] text-lg mb-6">Layanan Kesehatan Profesional yang Terpercaya</p>
          <p className="text-[#D8F3DC] mb-8 leading-relaxed">
            Kami dengan bangga menyediakan layanan kesehatan berkualitas tinggi dengan para terapis berpengalaman selama lebih dari 8 tahun dan memiliki sertifikasi resmi. Anda dapat memiliki keyakinan penuh bahwa Anda akan menerima perawatan yang profesional, aman, dan efektif dari tim terapis kami yang berkomitmen untuk membantu Anda mencapai kesehatan secara holistik
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tentang-kami"
              className="px-8 py-3 bg-white text-[#2D6A4F] font-semibold rounded-lg hover:bg-[#D8F3DC] transition-colors"
            >
              Selengkapnya
            </Link>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-[#52B788] text-white font-semibold rounded-lg hover:bg-[#40916C] transition-colors"
            >
              Konsultasi Offline Gratis!
            </a>
          </div>
        </div>
      </section>

      {/* BUKU SECTION */}
      <section className="py-16 px-4 bg-[#D8F3DC]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1B4332] mb-6">
            Buku Meditasi, Yoga & Kesehatan Holistik Karya Anand Krishna
          </h2>
          <Link
            href="/anand-krishna"
            className="inline-block px-8 py-3 bg-[#2D6A4F] text-white font-semibold rounded-lg hover:bg-[#1B4332] transition-colors"
          >
            Selengkapnya
          </Link>
        </div>
      </section>
    </>
  );
}
