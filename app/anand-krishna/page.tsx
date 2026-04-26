import Link from "next/link";

export default function AnandKrishnaPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#D8F3DC] py-16 px-4 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1B4332]">Anand Krishna</h1>
      </section>

      {/* Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose max-w-none text-gray-700 leading-relaxed space-y-5">
            <p>
              Bangga dengan akar budayanya dari Peradaban dan Kebudayaan Sunda-Sindhu-Saraswati yang Gemilang, Anand Krishna dilahirkan di Solo, Jawa Tengah pada 1956.
            </p>
            <p>
              Sejak usia belia, ia sudah menunjukkan bakat kepemimpinan yang luar biasa dalam setiap bidang yang ia geluti - dari dunia bisnis hingga spiritual. Tidak heran kalau dalam waktu singkat ia berhasil membangun sebuah kerajaan bisnis yang sangat sukses.
            </p>
            <p>
              Namun, di balik kesuksesan itu, Anand Krishna menderita penyakit leukemia yang hampir merenggut nyawanya. Berhadapan dengan kematian, ia memutuskan untuk meninggalkan semua harta bendanya dan melakukan perjalanan spiritual yang mendalam.
            </p>
            <p>
              Perjalanan itu membawanya ke berbagai penjuru dunia - India, Tibet, Nepal, Israel, Eropa - di mana ia berguru dengan para master spiritual dari berbagai tradisi. Pengalaman-pengalaman ini membentuk pandangannya yang unik tentang spiritualitas lintas batas agama dan budaya.
            </p>
            <p>
              Sembuh secara ajaib dari leukemia, Anand Krishna kembali ke Indonesia dengan misi baru: berbagi kebijaksanaan spiritual yang ia peroleh dengan masyarakat luas. Ia mendirikan Anand Ashram, pusat spiritualitas dan pengembangan diri yang kini memiliki cabang di berbagai kota di Indonesia.
            </p>
            <p>
              Hingga saat ini, Anand Krishna telah menulis lebih dari 170 buku tentang meditasi, yoga, filsafat timur, dan pengembangan diri dalam bahasa Indonesia dan Inggris. Buku-bukunya telah diterjemahkan ke berbagai bahasa dan dibaca oleh jutaan orang di seluruh dunia.
            </p>
            <p>
              Melalui program-program pelatihan dan meditasi yang ia kembangkan, jutaan orang telah merasakan transformasi nyata dalam kehidupan mereka - baik dari segi kesehatan fisik, keseimbangan mental, maupun pertumbuhan spiritual.
            </p>
            <p>
              Anand Krishna adalah pendiri Yayasan Anand Ashram, Yayasan Anand Krishna, Charter for Global Harmony, dan berbagai lembaga lainnya yang berfokus pada pengembangan manusia seutuhnya dan keharmonisan antar-umat beragama.
            </p>
            <p>
              Ia juga dikenal sebagai salah satu tokoh lintas agama yang paling berpengaruh di Indonesia, sering diundang untuk berbicara di berbagai forum nasional dan internasional tentang kerukunan, perdamaian, dan spiritualitas.
            </p>
            <p>
              Visinya sederhana namun mendalam: Manusia Baru Indonesia - manusia yang sehat jiwa dan raga, cerdas, berkarakter, dan mampu memberikan kontribusi nyata bagi peradaban.
            </p>
          </div>

          {/* Links */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-bold text-[#1B4332] mb-4">Tautan Terkait</h3>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://anandashram.or.id"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#D8F3DC] text-[#2D6A4F] font-semibold rounded-lg hover:bg-[#2D6A4F] hover:text-white transition-colors text-sm"
              >
                Anand Ashram Foundation
              </a>
              <a
                href="https://anandkrishna.or.id"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#D8F3DC] text-[#2D6A4F] font-semibold rounded-lg hover:bg-[#2D6A4F] hover:text-white transition-colors text-sm"
              >
                Yayasan Pendidikan Anand Krishna
              </a>
              <a
                href="https://charterforglobalharmony.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#D8F3DC] text-[#2D6A4F] font-semibold rounded-lg hover:bg-[#2D6A4F] hover:text-white transition-colors text-sm"
              >
                Charter for Global Harmony
              </a>
              <a
                href="https://anandkrishna.org"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#D8F3DC] text-[#2D6A4F] font-semibold rounded-lg hover:bg-[#2D6A4F] hover:text-white transition-colors text-sm"
              >
                Anand Krishna Profile
              </a>
              <a
                href="https://youtube.com/@anandkrishna"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#D8F3DC] text-[#2D6A4F] font-semibold rounded-lg hover:bg-[#2D6A4F] hover:text-white transition-colors text-sm"
              >
                Anand Krishna Youtube
              </a>
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/sembuh-dari-leukimia"
              className="inline-flex items-center gap-2 text-[#2D6A4F] font-semibold hover:underline"
            >
              Baca kisah: Sembuh dari Leukimia →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
