import Link from "next/link";
import Image from "next/image";
import { images } from "@/lib/images";

export default function AnandKrishnaPage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden py-28 px-4 text-center">
        <Image src={images.greenHeader} alt="" fill className="object-cover object-center" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-green-950/75 via-green-900/65 to-green-950/80" />
        <div className="relative z-10">
          <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold block mb-3">Pendiri &amp; Inspirator</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Anand Krishna</h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-4 bg-white relative overflow-hidden">
        <div className="blob absolute top-10 right-10 w-80 h-80 bg-green-100/50" />
        <div className="blob absolute bottom-10 left-10 w-64 h-64 bg-emerald-100/40" />
        <div className="max-w-4xl mx-auto relative">
          <div className="glass-card rounded-3xl p-8 sm:p-10 mb-8">
            {/* Photo + Bio layout */}
            <div className="flex flex-col sm:flex-row gap-8 items-start mb-6">
              <div className="flex-shrink-0 mx-auto sm:mx-0">
                <div className="relative w-44 h-44 rounded-full overflow-hidden ring-4 ring-[#52c273]/40 shadow-xl">
                  <Image
                    src={images.anandKrishna}
                    alt="Anand Krishna"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <p className="text-center text-xs text-[#1a6b2f] font-semibold mt-2">Anand Krishna</p>
              </div>
              <div className="flex-1 space-y-4 text-gray-700 leading-relaxed text-sm">
                <p>
                  Bangga dengan akar budayanya dari Peradaban dan Kebudayaan Sunda-Sindhu-Saraswati yang Gemilang, Anand Krishna dilahirkan di Solo, Jawa Tengah pada 1956.
                </p>
                <p>
                  Sejak usia belia, ia sudah menunjukkan bakat kepemimpinan yang luar biasa dalam setiap bidang yang ia geluti — dari dunia bisnis hingga spiritual. Tidak heran kalau dalam waktu singkat ia berhasil membangun sebuah kerajaan bisnis yang sangat sukses.
                </p>
                <p>
                  Namun, di balik kesuksesan itu, Anand Krishna menderita penyakit leukemia yang hampir merenggut nyawanya. Berhadapan dengan kematian, ia memutuskan untuk meninggalkan semua harta bendanya dan melakukan perjalanan spiritual yang mendalam.
                </p>
              </div>
            </div>
            <div className="space-y-4 text-gray-700 leading-relaxed text-sm">
              <p>
                Perjalanan itu membawanya ke berbagai penjuru dunia — India, Tibet, Nepal, Israel, Eropa — di mana ia berguru dengan para master spiritual dari berbagai tradisi. Pengalaman-pengalaman ini membentuk pandangannya yang unik tentang spiritualitas lintas batas agama dan budaya.
              </p>
              <p>
                Sembuh secara ajaib dari leukemia, Anand Krishna kembali ke Indonesia dengan misi baru: berbagi kebijaksanaan spiritual yang ia peroleh dengan masyarakat luas. Ia mendirikan Anand Ashram, pusat spiritualitas dan pengembangan diri yang kini memiliki cabang di berbagai kota di Indonesia.
              </p>
              <p>
                Hingga saat ini, Anand Krishna telah menulis lebih dari <strong className="text-[#0d3d1a]">170 buku</strong> tentang meditasi, yoga, filsafat timur, dan pengembangan diri dalam bahasa Indonesia dan Inggris. Buku-bukunya telah diterjemahkan ke berbagai bahasa dan dibaca oleh jutaan orang di seluruh dunia.
              </p>
              <p>
                Melalui program-program pelatihan dan meditasi yang ia kembangkan, jutaan orang telah merasakan transformasi nyata dalam kehidupan mereka — baik dari segi kesehatan fisik, keseimbangan mental, maupun pertumbuhan spiritual.
              </p>
              <p>
                Anand Krishna adalah pendiri Yayasan Anand Ashram, Yayasan Anand Krishna, Charter for Global Harmony, dan berbagai lembaga lainnya yang berfokus pada pengembangan manusia seutuhnya dan keharmonisan antar-umat beragama.
              </p>
              <p>
                Visinya sederhana namun mendalam: <strong className="text-[#1a6b2f]">Manusia Baru Indonesia</strong> — manusia yang sehat jiwa dan raga, cerdas, berkarakter, dan mampu memberikan kontribusi nyata bagi peradaban.
              </p>
            </div>
          </div>

          {/* Buku */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 mb-6">
            <h3 className="text-lg font-bold text-[#0d3d1a] mb-2">Karya Buku</h3>
            <p className="text-gray-500 text-sm mb-5">Lebih dari 170 judul buku yang telah dibaca jutaan orang.</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
              {[
                { img: "/assets/buku/neo-self.jpg", title: "Neo Self Empowerment", href: "https://www.booksindonesia.com/produk/anandas-neo-self-empowerment-seni-memberdaya-diri-bagi-orang-modern/" },
                { img: "/assets/buku/kundalini-yoga.jpg", title: "Kundalini Yoga", href: "https://www.booksindonesia.com/produk/kundalini-yoga-dalam-hidup-sehari-hari/" },
                { img: "/assets/buku/yoga-sutra.jpg", title: "Yoga Sutra Patanjali", href: "https://www.booksindonesia.com/produk/yoga-sutra-patanjali-bagi-orang-modern-2/" },
                { img: "/assets/buku/science-fear.jpg", title: "The Science of Fear Management", href: "https://www.booksindonesia.com/produk/the-science-of-fear-management-the-art-of-being-happy-2/" },
              ].map((buku) => (
                <a key={buku.title} href={buku.href} target="_blank" rel="noopener noreferrer"
                  className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group block">
                  <Image src={buku.img} alt={buku.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                </a>
              ))}
            </div>
            <a
              href="https://www.booksindonesia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-2.5 bg-[#1a6b2f] text-white font-semibold rounded-xl hover:bg-[#0d3d1a] transition-all text-sm shadow-[0_4px_12px_rgba(26,107,47,0.3)]"
            >
              Selengkapnya →
            </a>
          </div>

          {/* Links */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 mb-6">
            <h3 className="text-lg font-bold text-[#0d3d1a] mb-5">Tautan Terkait</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Anand Ashram Foundation", href: "https://anandashram.or.id" },
                { label: "Yayasan Pendidikan Anand Krishna", href: "https://anandkrishna.or.id" },
                { label: "Charter for Global Harmony", href: "https://charterforglobalharmony.com" },
                { label: "Anand Krishna Profile", href: "https://anandkrishna.org" },
                { label: "Anand Krishna Youtube", href: "https://youtube.com/@anandkrishna" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-green-50 border border-[#1a6b2f]/20 text-[#1a6b2f] font-semibold rounded-xl hover:bg-[#1a6b2f] hover:text-white transition-all text-sm"
                >
                  {link.label} →
                </a>
              ))}
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/sembuh-dari-leukimia"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#f97316] text-white font-semibold rounded-xl hover:bg-[#ea6d0a] transition-all shadow-[0_4px_12px_rgba(249,115,22,0.35)]"
            >
              Baca kisah: Sembuh dari Leukimia →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
