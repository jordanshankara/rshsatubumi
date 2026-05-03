import Link from "next/link";

const WA_LINK = "https://wa.me/628166772250";

export default function LayananPage() {
  return (
    <>
      {/* Header */}
      <section className="gradient-hero relative overflow-hidden py-20 px-4 text-center">
        <div className="blob absolute -top-20 right-0 w-96 h-96 bg-green-300/35" />
        <div className="blob absolute bottom-0 left-0 w-72 h-72 bg-emerald-200/30" />
        <div className="relative">
          <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold block mb-3">Services</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d3d1a] mb-3">Layanan Pengobatan Kami</h1>
          <p className="text-[#1a6b2f] text-lg max-w-xl mx-auto">Pendekatan holistik yang menyentuh tubuh, pikiran &amp; jiwa</p>
        </div>
      </section>

      {/* 3 Kartu Layanan */}
      <section className="py-20 px-4 bg-white relative overflow-hidden">
        <div className="blob absolute top-10 right-10 w-80 h-80 bg-green-100/60" />
        <div className="max-w-7xl mx-auto relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Kartu 1 */}
            <div className="glass-card rounded-2xl p-8 hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(13,61,26,0.18)] transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1a6b2f] to-[#52c273] flex items-center justify-center mb-5 shadow-[0_4px_16px_rgba(26,107,47,0.35)] group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
                </svg>
              </div>
              <span className="inline-block bg-orange-50 text-[#f97316] text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
                Tes Kesehatan
              </span>
              <h2 className="text-xl font-bold text-[#0d3d1a] mb-4">Quantum Scanning</h2>
              <p className="text-gray-600 leading-relaxed text-sm">
                Tes Kesehatan Quantum Scanning (Q-Scan) membantu mendeteksi kelemahan atau gangguan tubuh secara cepat, akurat, dan tanpa radiasi. Dengan teknologi Magnetic Resonance Modulation, Q-Scan memberikan analisis lengkap untuk mencegah penyakit sejak dini.
              </p>
            </div>

            {/* Kartu 2 */}
            <div className="glass-card rounded-2xl p-8 hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(13,61,26,0.18)] transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2d9348] to-[#52c273] flex items-center justify-center mb-5 shadow-[0_4px_16px_rgba(45,147,72,0.35)] group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="inline-block bg-green-50 text-[#1a6b2f] text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
                Energi Penyembuhan
              </span>
              <h2 className="text-xl font-bold text-[#0d3d1a] mb-4">Divya Aushadh (Neo Zen Reiki)</h2>
              <p className="text-gray-600 leading-relaxed text-sm">
                Metode pengobatan menggunakan energi alam atau medan energi di sekitar tubuh untuk membantu meningkatkan aliran energi ke seluruh tubuh sehingga membantu proses penyembuhan alami.
              </p>
            </div>

            {/* Kartu 3 */}
            <div className="glass-card rounded-2xl p-8 hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(13,61,26,0.18)] transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#f97316] to-[#ea6d0a] flex items-center justify-center mb-5 shadow-[0_4px_16px_rgba(249,115,22,0.35)] group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="inline-block bg-orange-50 text-[#f97316] text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
                Program Cepat
              </span>
              <h2 className="text-xl font-bold text-[#0d3d1a] mb-4">Sehat dalam Sekejap</h2>
              <p className="text-gray-600 leading-relaxed text-sm">
                Program Khusus yang dirancang untuk membantu Anda memulai langkah awal menuju kesehatan optimal dengan cara praktis dan alami. Teknik detoksifikasi, pola makan sehat, dan keseimbangan tubuh-pikiran.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Program Eksklusif */}
      <section className="py-20 px-4 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0d3d1a 0%, #1a6b2f 100%)" }}>
        <div className="blob absolute -top-20 right-20 w-96 h-96 bg-green-400/15" />
        <div className="blob absolute bottom-0 left-0 w-72 h-72 bg-emerald-400/10" />
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="inline-block bg-[#f97316] text-white text-sm font-bold px-5 py-2 rounded-full mb-6 uppercase tracking-wide shadow-[0_4px_12px_rgba(249,115,22,0.4)]">
            PROGRAM EKSLUSIF!
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
            7 Hari Menuju Sehat<br />Raga &amp; Jiwa
          </h2>
          <p className="text-green-200 text-lg mb-4 leading-relaxed max-w-2xl mx-auto">
            Program yang dirancang untuk membantu Anda mengubah gaya hidup menjadi sehat sejati dan seimbang. Selama 7 hari, Anda akan menjalani detoks alami, pola makan bergizi, meditasi, dan aktivitas fisik yang mendukung penyembuhan tubuh dan pikiran secara holistik.
          </p>
          <div className="glass-dark inline-flex flex-col sm:flex-row gap-1 sm:gap-6 px-6 py-3 rounded-2xl mt-2">
            <p className="text-[#52c273] font-semibold text-lg italic">Your Luxury Healing Program</p>
            <span className="hidden sm:block text-white/30">|</span>
            <p className="text-[#52c273] font-semibold text-lg italic">100% Offline is The New Luxury</p>
          </div>
        </div>
      </section>

      {/* Gejala Section */}
      <section className="py-20 px-4 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #e8f5e9 0%, #f0fff4 100%)" }}>
        <div className="blob absolute top-0 right-0 w-64 h-64 bg-green-200/40" />
        <div className="max-w-4xl mx-auto relative">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-[#0d3d1a] mb-2">
              Apakah anda pernah atau sering merasakan…
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {[
              "Pusing dan sakit kepala",
              "Mudah lelah atau pegal",
              "Sering buang air atau malah sembelit",
              "Sering kram atau nyeri leher",
              "Sesak di dada",
            ].map((gejala, i) => (
              <div key={i} className="glass-card rounded-xl px-4 py-3.5 flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#f97316] to-[#ea6d0a] flex items-center justify-center flex-shrink-0">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01M12 3C6.477 3 2 7.477 2 12s4.477 9 10 9 10-4.477 10-9S17.523 3 12 3z" />
                  </svg>
                </div>
                <span className="text-gray-700 text-sm">{gejala}</span>
              </div>
            ))}
          </div>

          <div className="glass-dark rounded-2xl p-6 mb-8 text-center">
            <p className="text-white font-semibold leading-relaxed">
              Waspadalah — ini adalah pertanda awal <span className="text-[#f97316]">PENYAKIT AKIBAT GAYA HIDUP</span> seperti diabetes, hipertensi, obesitas, kolesterol tinggi dan insomnia!
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-bold text-[#0d3d1a] mb-5 text-center">
              Apakah Anda sudah mencoba gaya hidup sehat, tapi…
            </h3>
            <div className="space-y-3">
              {[
                "Lingkungan dan situasi tidak mendukung",
                "Kurang pengetahuan tentang gaya hidup sehat",
                "Kurang tekun dalam melakoni pola hidup yang sehat",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-0">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Program Detail */}
      <section className="py-20 px-4 bg-white relative overflow-hidden">
        <div className="blob absolute -top-10 left-1/2 -translate-x-1/2 w-[500px] h-64 bg-green-100/60" />
        <div className="max-w-4xl mx-auto relative">
          <div className="text-center mb-10">
            <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold block mb-3">PROGRAM DETAIL</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d3d1a] mb-3">
              Ikuti Program 7 Hari Menuju Sehat Raga &amp; Jiwa
            </h2>
            <p className="text-gray-600 text-sm">
              <span className="font-semibold">Lokasi:</span> Rumah Sehat Holistik Satu Bumi, Jl. Raya Bukit Pelangi Km. 2 Gadog Ciawi – Bogor
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8 mb-8">
            <h3 className="text-lg font-bold text-[#1a6b2f] mb-6">Pelajari dan praktikkan langsung:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "Holistic Detox", desc: "buang racun dari tubuh dan pikiran Anda" },
                { title: "Life Style Transformation", desc: "transformasi nyata dari gaya hidup Anda" },
                { title: "Self Empowerment Meditation", desc: "meditasi pemberdayaan diri" },
                { title: "Ananda's Integral Meditative Yoga", desc: "Yoga yang mudah diterapkan setiap hari" },
                { title: "Plant Based Healthy Diet", desc: "makanan sehat yang rendah inflamasi" },
                { title: "Sound & Music Therapy", desc: "terapi suara dan musik untuk sehat holistik" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl" style={{ background: "linear-gradient(135deg, #e8f5e9, #f0fff4)" }}>
                  <div className="w-6 h-6 rounded-full bg-[#2d9348] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-[#0d3d1a] text-sm">{item.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">({item.desc})</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-gray-600 text-center mb-8 text-sm">
            Anda juga akan didampingi oleh tim terapis berpengalaman yang akan membimbing dan memberikan dukungan penuh dalam menjalani gaya hidup sehat!
          </p>

          <div className="text-center">
            <p className="text-2xl font-bold text-[#1a6b2f] mb-6">Yuk! Sehat dari sekarang!</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-[#f97316] text-white font-bold rounded-xl hover:bg-[#ea6d0a] transition-all shadow-[0_4px_16px_rgba(249,115,22,0.35)] hover:-translate-y-0.5"
              >
                Daftar Sekarang!
              </a>
              <span className="text-red-500 font-semibold text-sm">⚡ Tempat Terbatas!</span>
              <Link
                href="/kontak"
                className="px-8 py-3.5 border-2 border-[#1a6b2f] text-[#1a6b2f] font-semibold rounded-xl hover:bg-[#1a6b2f] hover:text-white transition-all"
              >
                Hubungi Kami
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
