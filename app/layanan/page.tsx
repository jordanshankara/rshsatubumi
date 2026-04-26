import Link from "next/link";

const WA_LINK = "https://wa.me/628166772250";

export default function LayananPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#D8F3DC] py-16 px-4 text-center">
        <p className="text-[#52B788] uppercase tracking-widest text-sm font-semibold mb-2">Services</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1B4332] mb-2 uppercase">SERVICES</h1>
        <p className="text-xl text-[#2D6A4F]">Layanan Pengobatan Kami</p>
      </section>

      {/* 3 Kartu Layanan */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Kartu 1 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow">
            <span className="inline-block bg-[#D8F3DC] text-[#2D6A4F] text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
              Tes Kesehatan
            </span>
            <h2 className="text-xl font-bold text-[#1B4332] mb-4">Quantum Scanning</h2>
            <p className="text-gray-600 leading-relaxed text-sm">
              Tes Kesehatan Quantum Scanning (Q-Scan) membantu mendeteksi kelemahan atau gangguan tubuh secara cepat, akurat, dan tanpa radiasi. Dengan teknologi Magnetic Resonance Modulation, Q-Scan memberikan analisis lengkap untuk mencegah penyakit sejak dini. Pilihan tepat untuk menjaga kesehatan optimal Anda!
            </p>
          </div>

          {/* Kartu 2 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold text-[#1B4332] mb-4">Divya Aushadh (Neo Zen Reiki)</h2>
            <p className="text-gray-600 leading-relaxed text-sm">
              Metode pengobatan menggunakan energi alam atau medan energi di sekitar tubuh untuk membantu meningkatkan aliran energi ke seluruh tubuh sehingga membantu proses penyembuhan alami
            </p>
          </div>

          {/* Kartu 3 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold text-[#1B4332] mb-4">Sehat dalam Sekejap</h2>
            <p className="text-gray-600 leading-relaxed text-sm">
              Program Khusus yang dirancang untuk membantu Anda memulai langkah awal menuju kesehatan optimal dengan cara praktis dan alami. Dalam waktu singkat, Anda akan diajarkan teknik detoksifikasi, pola makan sehat, dan keseimbangan tubuh-pikiran yang mudah diterapkan. Cocok untuk siapa saja yang ingin merasakan manfaat kesehatan secara cepat dan menyeluruh!
            </p>
          </div>
        </div>
      </section>

      {/* Program Eksklusif */}
      <section className="py-16 px-4 bg-[#2D6A4F] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-[#52B788] text-white text-sm font-bold px-4 py-1 rounded-full mb-4 uppercase tracking-wide">
            PROGRAM EKSLUSIF!
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">7 Hari Menuju Sehat Raga & Jiwa</h2>
          <p className="text-[#D8F3DC] text-lg mb-4 leading-relaxed">
            Program yang dirancang untuk membantu Anda mengubah gaya hidup menjadi sehat sejati dan seimbang. Selama 7 hari, Anda akan menjalani detoks alami, pola makan bergizi, meditasi, dan aktivitas fisik yang mendukung penyembuhan tubuh dan pikiran secara holistik.
          </p>
          <p className="text-[#52B788] font-semibold text-lg italic mb-1">Your Luxury Healing Program</p>
          <p className="text-[#52B788] font-semibold text-lg italic">100% Offline is The New Luxury</p>
        </div>
      </section>

      {/* Gejala Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-[#1B4332] mb-6 text-center">
            Apakah anda pernah atau sering merasakan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {[
              "pusing dan sakit kepala",
              "mudah lelah atau pegal",
              "sering buang air atau malah sembelit",
              "sering kram atau nyeri leher",
              "sesak di dada",
            ].map((gejala, i) => (
              <div key={i} className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 shadow-sm border border-gray-100">
                <span className="w-2 h-2 rounded-full bg-[#2D6A4F] flex-shrink-0"></span>
                <span className="text-gray-700">{gejala}</span>
              </div>
            ))}
          </div>

          <div className="bg-[#1B4332] text-white rounded-xl p-6 mb-8 text-center">
            <p className="text-lg font-semibold">
              Waspadalah karena ini adalah pertanda awal PENYAKIT AKIBAT GAYA HIDUP seperti diabetes, hipertensi, obesitas, kolesterol tinggi dan insomnia!
            </p>
          </div>

          <h3 className="text-xl font-bold text-[#1B4332] mb-4 text-center">
            Apakah Anda sudah mencoba gaya hidup sehat, tapi…
          </h3>
          <div className="space-y-3 mb-8">
            {[
              "Lingkungan dan situasi tidak mendukung",
              "Kurang pengetahuan tentang gaya hidup sehat",
              "Kurang tekun dalam melakoni pola hidup yang sehat",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-white rounded-lg px-4 py-3 shadow-sm border border-gray-100">
                <span className="text-[#2D6A4F] font-bold mt-0.5">•</span>
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Detail */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1B4332] mb-3 text-center">
            Ikuti Program 7 Hari Menuju Sehat Raga & Jiwa
          </h2>
          <p className="text-center text-gray-600 mb-8">
            <strong>Lokasi:</strong> Rumah Sehat Holistik Satu Bumi, Jl. Raya Bukit Pelangi Km. 2 Gadog Ciawi - Bogor
          </p>

          <h3 className="text-xl font-bold text-[#2D6A4F] mb-4">Pelajari dan praktikkan langsung:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {[
              { title: "Holistic Detox", desc: "buang racun dari tubuh dan pikiran Anda" },
              { title: "Life Style Transformation", desc: "transformasi nyata dari gaya hidup Anda" },
              { title: "Self Empowerment Meditation", desc: "meditasi pemberdayaan diri" },
              { title: "Ananda's Integral Meditative Yoga", desc: "Yoga yang mudah diterapkan setiap hari" },
              { title: "Plant Based Healthy Diet", desc: "makanan sehat yang rendah inflamasi" },
              { title: "Sound & Music Therapy", desc: "terapi suara dan musik untuk sehat holistik" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-[#D8F3DC] rounded-lg p-4">
                <span className="text-[#2D6A4F] font-bold mt-0.5">✓</span>
                <div>
                  <p className="font-semibold text-[#1B4332]">{item.title}</p>
                  <p className="text-sm text-gray-600">({item.desc})</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-gray-700 text-center mb-4">
            Anda juga akan didampingi oleh tim terapis berpengalaman yang akan membimbing dan memberikan dukungan penuh dalam menjalani gaya hidup sehat!
          </p>

          <div className="text-center">
            <p className="text-2xl font-bold text-[#2D6A4F] mb-6">Yuk! Sehat dari sekarang!</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-[#2D6A4F] text-white font-bold rounded-lg hover:bg-[#1B4332] transition-colors"
              >
                Daftar Sekarang!
              </a>
              <span className="text-red-600 font-semibold">Tempat Terbatas!</span>
            </div>
            <p className="text-gray-600 mt-4 mb-3">Untuk informasi lebih lanjut dan pendaftaran...</p>
            <Link
              href="/kontak"
              className="inline-block px-8 py-3 border-2 border-[#2D6A4F] text-[#2D6A4F] font-semibold rounded-lg hover:bg-[#2D6A4F] hover:text-white transition-colors"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
