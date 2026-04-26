import Link from "next/link";

const WA_LINK = "https://wa.me/628166772250";

const dewanPenasihat = [
  {
    name: "dr. Danny Wiradharma, S.H., M.S.",
    role: "Ketua Dewan Penasihat",
    specialty: "Ahli Imunologi",
  },
  {
    name: "dr. Made Arya Wardhana, MARS",
    role: "Anggota Dewan Penasihat",
    specialty: "Dokter Umum",
  },
  {
    name: "Dr. dr. Lili Indrawati, M. Kes.",
    role: "Anggota Dewan Penasihat",
    specialty: "Doktor Ilmu Gizi FKUI",
  },
  {
    name: "dr. Jeumpa Fitri",
    role: "Anggota Dewan Penasihat",
    specialty: "Dokter Umum",
  },
];

const timTerapis = [
  {
    name: "Liny Tjeris, BA",
    role: "Master Divya Aushadh (Neo Zen Reiki)",
    exp: "dengan pengalaman lebih dari 20 tahun",
  },
  {
    name: "Tanti Meilyawati, S.E.",
    role: "Certified Yoga Acharya",
    exp: "dengan pengalaman lebih dari 15 tahun",
  },
  {
    name: "Dra. Dewi Juniarti, Psi",
    role: "Psikolog",
    exp: "dengan pengalaman lebih dari 20 tahun",
  },
  {
    name: "Mikael Budi Setiawan, S.T.",
    role: "Praktisi dan Fasilitator Meditasi",
    exp: "dengan pengalaman lebih dari 15 tahun",
  },
  {
    name: "Wito, S.Kom.",
    role: "Certified Acupressure Therapist",
    exp: "",
  },
  {
    name: "Ismoyo Palgunadi, S.Sos",
    role: "Pakar Ayurveda",
    exp: "dengan pengalaman lebih dari 18 tahun",
  },
  {
    name: "Muslihah, S.Hi",
    role: "Certified Acupressure Therapist",
    exp: "",
  },
];

const testimoni = [
  {
    text: "Saya memiliki masalah dengan berat badan yang menyebabkan lutut saya sakit dan menghambat aktivitas saya. Namun, dari hari ke hari, lutut saya terasa jauh lebih baik. Ternyata, dalam 7 hari ini, berat badan saya turun 2 kg. Program yang luar biasa",
    name: "Oka (50)",
    title: "Dosen, Denpasar",
  },
  {
    text: "Ketika didiagnosis dengan gangguan kesehatan kronis, saya merasa sangat takut dan menderita, hingga seluruh keluarga ikut merasakannya. Setelah mengikuti program, terjadi perubahan baik secara fisik maupun mental. Bengkak di pipi agak mengecil dan mental saya lebih tenang, sampai kakak saya bilang saya lebih chill dan anak saya : \"Alhamdulillah yah mamah sekarang jarang Marah\". Sekarang kami mampu menghadapi situasi ini dengan lebih tenang dan semangat.",
    name: "Dachlia (30)",
    title: "Ibu Rumah Tangga, Tangerang",
  },
  {
    text: "Saya mengalami masalah asam urat tinggi yang menyebabkan nyeri pada tangan dan kaki saya. Namun, setelah mengikuti program selama 7 hari, Puji Tuhan, kondisi tangan dan kaki saya telah membaik. Rasa kaku dan pegal-pegal saya hilang.",
    name: "Djumari (69)",
    title: "Wiraswasta, Magelang",
  },
];

export default function TentangKamiPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#D8F3DC] py-16 px-4 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1B4332] mb-3">Tentang Kami</h1>
        <p className="text-[#40916C] text-lg">kami bekerja dengan mitra terbaik</p>
      </section>

      {/* About Text */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-[#1B4332] mb-6">
            Selamat Datang di Rumah Sehat Holistik Satu Bumi
            <span className="block text-lg font-normal text-[#40916C] mt-1">
              (Dibawah Naungan Yayasan Manusia Sehat)
            </span>
          </h2>

          <div className="space-y-5 text-gray-700 leading-relaxed">
            <p>
              Rumah Sehat Holistik (RSH) Satu Bumi adalah Pusat Kesehatan berbasis terapi/usada dan pelatihan tradisional yang berlokasi di Jl. Raya Bukit Pelangi Km. 2, Gadog, Ciawi – Bogor, didirikan atas prakarsa Bapak Anand Krishna dan terinspirasi oleh Mā Archanā (Maya Safira Muchtar) yang mendedikasikan seluruh hidupnya untuk menghidupkan kembali ilmu-ilmu Usada Kuno yang masih sangat relevan. Kami berkomitmen untuk memberikan pelayanan dan perawatan kesehatan alami yang holistik kepada masyarakat yang membutuhkannya.
            </p>
            <p>
              RSH Satu Bumi percaya bahwa proses penyembuhan bersifat holistik, yaitu menyentuh tubuh, pikiran, rasa dan jiwa. (Sembah Raga, Sembah Cipta, Sembah Rasa & Sembah Jiwa)
            </p>
            <p>
              Kami meyakini bahwa terapi/usada dan pelatihan alami serta perubahan gaya hidup yang sehat dapat memberikan manfaat jangka panjang bagi kesehatan secara utuh. Oleh karena itu, panduan terapi seperti Ananda Divya Ausadh (Neo Zen Reiki), Terapi/usada Herbal, Meditasi dan Pola Makan yang seimbang, akan memperkuat sistem kekebalan tubuh, mengatasi stres dan mencapai keseimbangan mental dan emosional bagi setiap peserta.
            </p>
            <p>
              Demikian, RSH Satu Bumi berkomitmen untuk memberikan perawatan terbaik, mendukung peserta untuk mengubah gaya hidup menjadi lebih sehat dalam perjalanan menuju kesehatan secara holistik.
            </p>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#2D6A4F] text-white rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-4 text-[#D8F3DC]">Visi</h3>
            <p className="text-lg italic leading-relaxed">
              "Layani Tuhan dengan Melayani Kemanusiaan dan Masyarakat"
            </p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold mb-4 text-[#1B4332]">Misi</h3>
            <ol className="space-y-4 list-decimal list-inside text-gray-700">
              <li className="leading-relaxed">
                Memberikan pelayanan kesehatan yang terbaik berbasis terapi/usada dan pelatihan tradisional yang aman, efektif dan terpercaya
              </li>
              <li className="leading-relaxed">
                Mengedukasi masyarakat tentang manfaat terapi/usada dan pelatihan tradisional serta pentingnya perubahan gaya hidup menjadi lebih sehat untuk meningkatkan kualitas hidup serta meraih kesehatan secara holistik.
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Dewan Penasihat */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1B4332] mb-3">Dewan Penasihat</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Mewujudkan kesejahteraan dan kebahagiaan sejati dengan dukungan para Pakar Kesehatan melalui pendekatan holistik bagi Body, Mind, dan Soul
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dewanPenasihat.map((d, i) => (
              <div key={i} className="bg-[#D8F3DC] rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-[#2D6A4F] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h4 className="font-bold text-[#1B4332] text-sm mb-1">{d.name}</h4>
                <p className="text-[#2D6A4F] text-xs font-semibold mb-1">{d.role}</p>
                <p className="text-gray-600 text-xs">{d.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tim Terapis */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1B4332] mb-3">
              Terapis Terampil dengan Pengalaman Belasan Tahun
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Pelayanan kami mencakup terapi/usada alami serta perubahan gaya hidup yang sehat untuk mencapai keseimbangan bagi setiap peserta secara menyeluruh antara tubuh, pikiran dan perasaan, serta jiwa
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {timTerapis.map((t, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-[#D8F3DC] rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-[#2D6A4F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h4 className="font-bold text-[#1B4332] mb-1">{t.name}</h4>
                <p className="text-[#2D6A4F] text-sm font-semibold mb-1">{t.role}</p>
                {t.exp && <p className="text-gray-500 text-xs">{t.exp}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimoni */}
      <section className="py-16 px-4 bg-[#2D6A4F]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Mereka yang merasakan manfaat program ini
            </h2>
            <p className="text-[#D8F3DC] text-lg">Testimoni Klien Kami</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimoni.map((t, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                <svg className="w-8 h-8 text-[#52B788] mb-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">{t.text}</p>
                <div>
                  <p className="font-bold text-[#1B4332]">{t.name}</p>
                  <p className="text-[#40916C] text-xs">{t.title}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/kontak"
              className="inline-block px-8 py-3 bg-white text-[#2D6A4F] font-bold rounded-lg hover:bg-[#D8F3DC] transition-colors"
            >
              Dapatkan Konsultasi Gratis
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
