import Link from "next/link";

const WA_LINK = "https://wa.me/628166772250";

const dewanPenasihat = [
  { name: "dr. Danny Wiradharma, S.H., M.S.", role: "Ketua Dewan Penasihat", specialty: "Ahli Imunologi" },
  { name: "dr. Made Arya Wardhana, MARS", role: "Anggota Dewan Penasihat", specialty: "Dokter Umum" },
  { name: "Dr. dr. Lili Indrawati, M. Kes.", role: "Anggota Dewan Penasihat", specialty: "Doktor Ilmu Gizi FKUI" },
  { name: "dr. Jeumpa Fitri", role: "Anggota Dewan Penasihat", specialty: "Dokter Umum" },
];

const timTerapis = [
  { name: "Liny Tjeris, BA", role: "Master Divya Aushadh (Neo Zen Reiki)", exp: "Pengalaman lebih dari 20 tahun" },
  { name: "Tanti Meilyawati, S.E.", role: "Certified Yoga Acharya", exp: "Pengalaman lebih dari 15 tahun" },
  { name: "Dra. Dewi Juniarti, Psi", role: "Psikolog", exp: "Pengalaman lebih dari 20 tahun" },
  { name: "Mikael Budi Setiawan, S.T.", role: "Praktisi dan Fasilitator Meditasi", exp: "Pengalaman lebih dari 15 tahun" },
  { name: "Wito, S.Kom.", role: "Certified Acupressure Therapist", exp: "" },
  { name: "Ismoyo Palgunadi, S.Sos", role: "Pakar Ayurveda", exp: "Pengalaman lebih dari 18 tahun" },
  { name: "Muslihah, S.Hi", role: "Certified Acupressure Therapist", exp: "" },
];

const testimoni = [
  {
    text: "Saya memiliki masalah dengan berat badan yang menyebabkan lutut saya sakit dan menghambat aktivitas saya. Namun, dari hari ke hari, lutut saya terasa jauh lebih baik. Ternyata, dalam 7 hari ini, berat badan saya turun 2 kg. Program yang luar biasa",
    name: "Oka (50)",
    title: "Dosen, Denpasar",
  },
  {
    text: "Ketika didiagnosis dengan gangguan kesehatan kronis, saya merasa sangat takut dan menderita. Setelah mengikuti program, terjadi perubahan baik secara fisik maupun mental. Bengkak di pipi agak mengecil dan mental saya lebih tenang.",
    name: "Dachlia (30)",
    title: "Ibu Rumah Tangga, Tangerang",
  },
  {
    text: "Saya mengalami masalah asam urat tinggi yang menyebabkan nyeri pada tangan dan kaki saya. Namun, setelah mengikuti program selama 7 hari, kondisi tangan dan kaki saya telah membaik. Rasa kaku dan pegal-pegal saya hilang.",
    name: "Djumari (69)",
    title: "Wiraswasta, Magelang",
  },
];

export default function TentangKamiPage() {
  return (
    <>
      {/* Header */}
      <section className="gradient-hero relative overflow-hidden py-20 px-4 text-center">
        <div className="blob absolute -top-20 right-0 w-96 h-96 bg-green-300/35" />
        <div className="blob absolute bottom-0 left-0 w-72 h-72 bg-emerald-200/30" />
        <div className="relative">
          <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold block mb-3">About Us</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d3d1a] mb-3">Tentang Kami</h1>
          <p className="text-[#1a6b2f] text-lg">Kami bekerja dengan mitra terbaik</p>
        </div>
      </section>

      {/* About Text */}
      <section className="py-20 px-4 bg-white relative overflow-hidden">
        <div className="blob absolute top-0 right-0 w-80 h-80 bg-green-100/50" />
        <div className="max-w-4xl mx-auto relative">
          <div className="glass-card rounded-3xl p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-[#0d3d1a] mb-2">
              Selamat Datang di Rumah Sehat Holistik Satu Bumi
            </h2>
            <p className="text-[#1a6b2f] text-sm font-medium mb-6">(Dibawah Naungan Yayasan Manusia Sehat)</p>

            <div className="space-y-4 text-gray-700 leading-relaxed text-sm">
              <p>
                Rumah Sehat Holistik (RSH) Satu Bumi adalah Pusat Kesehatan berbasis terapi/usada dan pelatihan tradisional yang berlokasi di Jl. Raya Bukit Pelangi Km. 2, Gadog, Ciawi – Bogor, didirikan atas prakarsa Bapak Anand Krishna dan terinspirasi oleh Mā Archanā (Maya Safira Muchtar) yang mendedikasikan seluruh hidupnya untuk menghidupkan kembali ilmu-ilmu Usada Kuno yang masih sangat relevan.
              </p>
              <p>
                RSH Satu Bumi percaya bahwa proses penyembuhan bersifat holistik, yaitu menyentuh tubuh, pikiran, rasa dan jiwa. (Sembah Raga, Sembah Cipta, Sembah Rasa &amp; Sembah Jiwa)
              </p>
              <p>
                Kami meyakini bahwa terapi/usada dan pelatihan alami serta perubahan gaya hidup yang sehat dapat memberikan manfaat jangka panjang bagi kesehatan secara utuh. Panduan terapi seperti Ananda Divya Ausadh (Neo Zen Reiki), Terapi Herbal, Meditasi dan Pola Makan yang seimbang, akan memperkuat sistem kekebalan tubuh dan mencapai keseimbangan mental dan emosional.
              </p>
              <p>
                RSH Satu Bumi berkomitmen untuk memberikan perawatan terbaik, mendukung peserta untuk mengubah gaya hidup menjadi lebih sehat dalam perjalanan menuju kesehatan secara holistik.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="py-20 px-4 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #e8f5e9 0%, #f0fff4 100%)" }}>
        <div className="blob absolute top-0 left-0 w-72 h-72 bg-green-200/40" />
        <div className="max-w-4xl mx-auto relative">
          <div className="text-center mb-10">
            <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold block mb-3">VISI &amp; MISI</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d3d1a]">Tujuan &amp; Arah Kami</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative overflow-hidden rounded-2xl p-8" style={{ background: "linear-gradient(135deg, #0d3d1a, #1a6b2f)" }}>
              <div className="blob absolute -top-10 -right-10 w-40 h-40 bg-green-400/20" />
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-4 text-[#52c273]">Visi</h3>
                <p className="text-xl italic leading-relaxed text-white">
                  &ldquo;Layani Tuhan dengan Melayani Kemanusiaan dan Masyarakat&rdquo;
                </p>
              </div>
            </div>
            <div className="glass-card rounded-2xl p-8">
              <div className="w-10 h-10 rounded-xl bg-[#e8f5e9] flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-[#1a6b2f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 text-[#0d3d1a]">Misi</h3>
              <ol className="space-y-4 text-gray-700 text-sm">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#1a6b2f] text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
                  <span className="leading-relaxed">Memberikan pelayanan kesehatan berbasis terapi/usada dan pelatihan tradisional yang aman, efektif dan terpercaya</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#1a6b2f] text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
                  <span className="leading-relaxed">Mengedukasi masyarakat tentang manfaat terapi/usada tradisional serta pentingnya perubahan gaya hidup menjadi lebih sehat untuk meraih kesehatan secara holistik.</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Dewan Penasihat */}
      <section className="py-20 px-4 bg-white relative overflow-hidden">
        <div className="blob absolute top-10 right-10 w-80 h-80 bg-green-100/60" />
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-12">
            <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold block mb-3">TIM AHLI</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d3d1a] mb-3">Dewan Penasihat</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm">
              Mewujudkan kesejahteraan dan kebahagiaan sejati dengan dukungan para Pakar Kesehatan melalui pendekatan holistik bagi Body, Mind, dan Soul
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dewanPenasihat.map((d, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1a6b2f] to-[#52c273] flex items-center justify-center mx-auto mb-4 shadow-[0_4px_12px_rgba(26,107,47,0.3)]">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h4 className="font-bold text-[#0d3d1a] text-sm mb-1 leading-tight">{d.name}</h4>
                <p className="text-[#1a6b2f] text-xs font-semibold mb-1">{d.role}</p>
                <p className="text-gray-500 text-xs">{d.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tim Terapis */}
      <section className="py-20 px-4 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #e8f5e9 0%, #f0fff4 100%)" }}>
        <div className="blob absolute bottom-0 right-0 w-72 h-72 bg-green-200/40" />
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-12">
            <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold block mb-3">TIM TERAPIS</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d3d1a] mb-3">
              Terapis Terampil dengan Pengalaman Belasan Tahun
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm">
              Pelayanan kami mencakup terapi alami serta perubahan gaya hidup yang sehat untuk mencapai keseimbangan bagi setiap peserta secara menyeluruh
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {timTerapis.map((t, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 hover:-translate-y-1 transition-transform">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2d9348] to-[#52c273] flex items-center justify-center mb-4 shadow-[0_4px_12px_rgba(45,147,72,0.3)]">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h4 className="font-bold text-[#0d3d1a] mb-1">{t.name}</h4>
                <p className="text-[#1a6b2f] text-sm font-semibold mb-1">{t.role}</p>
                {t.exp && <p className="text-gray-500 text-xs flex items-center gap-1">
                  <svg className="w-3 h-3 text-[#f97316]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                  {t.exp}
                </p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimoni */}
      <section className="py-20 px-4 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0d3d1a 0%, #1a6b2f 100%)" }}>
        <div className="blob absolute -top-20 right-20 w-96 h-96 bg-green-400/15" />
        <div className="blob absolute bottom-0 left-0 w-72 h-72 bg-emerald-400/10" />
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-12">
            <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold block mb-3">TESTIMONI</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Mereka yang merasakan manfaat program ini
            </h2>
            <p className="text-green-300 text-sm">Testimoni Klien Kami</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimoni.map((t, i) => (
              <div key={i} className="glass-dark rounded-2xl p-6 hover:-translate-y-1 transition-transform">
                <svg className="w-8 h-8 text-[#52c273] mb-4 opacity-80" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-green-100/90 text-sm leading-relaxed mb-5">{t.text}</p>
                <div className="border-t border-white/10 pt-4">
                  <p className="font-bold text-white">{t.name}</p>
                  <p className="text-[#52c273] text-xs mt-0.5">{t.title}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/kontak"
              className="inline-block px-8 py-3.5 bg-[#f97316] text-white font-bold rounded-xl hover:bg-[#ea6d0a] transition-all shadow-[0_4px_16px_rgba(249,115,22,0.4)] hover:-translate-y-0.5"
            >
              Dapatkan Konsultasi Gratis
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
