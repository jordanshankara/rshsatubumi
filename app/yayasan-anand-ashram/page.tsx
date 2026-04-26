export default function YayasanAnandAshramPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#D8F3DC] py-16 px-4 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1B4332]">Tentang Yayasan Anand Ashram</h1>
      </section>

      {/* Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-6 text-gray-700 leading-relaxed">
          <p>
            Yayasan Anand Ashram adalah sebuah lembaga nirlaba yang didirikan oleh Anand Krishna dengan misi mulia: membantu setiap manusia untuk tumbuh dan berkembang secara utuh — jasmani, rohani, dan spiritual.
          </p>
          <p>
            Berdiri sejak tahun 1990-an, Yayasan Anand Ashram telah berkembang menjadi salah satu lembaga pengembangan diri dan spiritualitas yang paling berpengaruh di Indonesia. Dengan puluhan ribu anggota aktif dan jutaan pembaca buku karya Anand Krishna, pengaruhnya telah menyentuh kehidupan banyak orang di seluruh penjuru Nusantara.
          </p>

          <h2 className="text-2xl font-bold text-[#1B4332] mt-8">Visi & Misi</h2>
          <p>
            Yayasan Anand Ashram berkomitmen untuk mewujudkan manusia Indonesia yang sehat, cerdas, dan berkarakter — manusia yang mampu memberikan kontribusi nyata bagi bangsa dan kemanusiaan.
          </p>

          <h2 className="text-2xl font-bold text-[#1B4332] mt-8">Program dan Kegiatan</h2>
          <p>
            Yayasan Anand Ashram menyelenggarakan berbagai program dan kegiatan yang dirancang untuk mendukung pertumbuhan holistik setiap individu, antara lain:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Program meditasi reguler di berbagai kota</li>
            <li>Kelas yoga dan pranayama</li>
            <li>Seminar dan workshop pengembangan diri</li>
            <li>Retreat spiritual di berbagai lokasi</li>
            <li>Program kesehatan holistik melalui Rumah Sehat Holistik Satu Bumi</li>
            <li>Penerbitan dan distribusi buku-buku karya Anand Krishna</li>
            <li>Program sosial dan kemanusiaan</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#1B4332] mt-8">Jaringan Ashram dan Centre</h2>
          <p>
            Yayasan Anand Ashram memiliki jaringan yang luas di seluruh Indonesia, dengan pusat-pusat kegiatan di berbagai kota:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Anand Ashram Jakarta — pusat kegiatan utama di ibukota</li>
            <li>Anand Ashram Ubud, Bali — retreat dan meditasi di jantung budaya Bali</li>
            <li>Anand Krishna Centre Kuta, Bali</li>
            <li>Anand Krishna Centre Singaraja, Bali</li>
            <li>One Earth Retreat Centre Bogor — untuk program retreat dan kesehatan holistik</li>
            <li>Dan berbagai centre lainnya di kota-kota besar Indonesia</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#1B4332] mt-8">Pendekatan Holistik</h2>
          <p>
            Yang membedakan Yayasan Anand Ashram dari lembaga-lembaga sejenis adalah pendekatannya yang benar-benar holistik. Tidak ada sekat antara kesehatan fisik, kesehatan mental, dan pertumbuhan spiritual — semuanya dipandang sebagai satu kesatuan yang tidak terpisahkan.
          </p>
          <p>
            Ajaran-ajaran yang dikembangkan di Anand Ashram tidak berafiliasi dengan satu agama tertentu, melainkan mengambil inti kebijaksanaan dari berbagai tradisi spiritual dunia — Hindu, Buddha, Islam, Kristen, dan lainnya — dan menyajikannya dalam format yang dapat diterima dan diterapkan oleh siapa saja, tanpa memandang latar belakang agama atau budaya mereka.
          </p>

          <h2 className="text-2xl font-bold text-[#1B4332] mt-8">Hubungan dengan Rumah Sehat Holistik Satu Bumi</h2>
          <p>
            Rumah Sehat Holistik Satu Bumi adalah salah satu wujud nyata dari misi Yayasan Anand Ashram dalam bidang kesehatan. Didirikan di bawah Yayasan Manusia Sehat Anand Krishna, RSH Satu Bumi mengimplementasikan prinsip-prinsip kesehatan holistik yang telah dikembangkan selama bertahun-tahun dalam ekosistem Anand Ashram.
          </p>
          <p>
            Di sinilah para terapis yang telah terlatih dalam tradisi dan pendekatan Anand Ashram memberikan pelayanan kesehatan yang mencakup tubuh, pikiran, dan jiwa — melayani setiap individu yang datang dengan penuh kasih, perhatian, dan profesionalisme.
          </p>

          {/* Info link */}
          <div className="mt-10 pt-8 border-t border-gray-200">
            <a
              href="https://anandashram.or.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-[#2D6A4F] text-white font-semibold rounded-lg hover:bg-[#1B4332] transition-colors"
            >
              Info Selengkapnya
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
