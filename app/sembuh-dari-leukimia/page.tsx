import Link from "next/link";

const sections = [
  {
    heading: "JATUH PINGSAN",
    content: `Suatu hari di tahun 1993, di tengah kesibukannya mengurus bisnis yang besar dan berkembang pesat, Anand Krishna tiba-tiba jatuh pingsan di kantornya. Ini bukan pingsan biasa - ketika ia siuman, para dokter menemukan sesuatu yang sangat mengkhawatirkan dalam hasil pemeriksaan darahnya.

Tubuh yang selama ini ia abaikan demi mengejar kesuksesan bisnis kini memberikan sinyal darurat yang tidak bisa diabaikan lagi. Para dokter memintanya untuk segera melakukan pemeriksaan lebih lanjut.`,
  },
  {
    heading: "LEUKIMIA (KANKER DARAH)",
    content: `Hasil pemeriksaan menyeluruh memastikan diagnosis yang mengerikan: Anand Krishna menderita leukemia, atau yang lebih dikenal sebagai kanker darah. Penyakit ini dikenal sebagai salah satu jenis kanker yang paling mematikan dan sulit ditangani.

Sel-sel darah putihnya tumbuh tak terkendali, menghancurkan sel-sel darah sehat yang ia butuhkan untuk bertahan hidup. Tubuhnya yang dulu kuat dan penuh energi kini mulai melemah dengan cepat.

Para dokter spesialis terbaik dari berbagai rumah sakit ternama memberikan diagnosis yang sama: leukemia stadium lanjut.`,
  },
  {
    heading: "BERAPA LAMA LAGI BISA BERTAHAN HIDUP?",
    content: `Pertanyaan yang paling menakutkan itu pun harus ia hadapi. Para dokter, dengan ekspresi yang penuh keprihatinan, memberikan perkiraan yang sangat suram.

"Mungkin beberapa bulan lagi," kata salah seorang dokter dengan hati-hati. "Kalaupun kita lakukan kemoterapi intensif, hasilnya belum tentu memuaskan. Stadium penyakitnya sudah cukup lanjut."

Anand Krishna duduk diam mendengar vonis itu. Di satu sisi, ada rasa takut yang wajar sebagai manusia. Di sisi lain, ada sesuatu dalam dirinya yang menolak untuk menyerah begitu saja.`,
  },
  {
    heading: "PERGI KE INDIA MENEMUI SANG GURU",
    content: `Dalam kondisi sakit parah itu, Anand Krishna memutuskan untuk pergi ke India menemui gurunya. Bagi sebagian orang, keputusan ini terdengar gila - mengapa tidak tinggal di Indonesia dan menjalani pengobatan medis yang tersedia?

Namun Anand Krishna memiliki keyakinan bahwa ada sesuatu yang lebih dalam yang perlu ia temukan - sesuatu yang melampaui sekadar pengobatan fisik.

Perjalanan ke India itu bukan mudah dalam kondisinya yang semakin lemah. Namun tekadnya bulat. Ia ingin menemui Sang Guru dan mencari kebijaksanaan yang mungkin dapat membantunya menghadapi kondisi ini - apakah itu berarti sembuh, atau menghadapi kematian dengan damai.

Sang Guru menyambutnya dengan senyum hangat dan mata yang memancarkan kedamaian. "Kamu datang tepat waktu," kata Sang Guru. Kata-kata itu mengandung makna yang jauh lebih dalam dari sekadar ucapan selamat datang.`,
  },
  {
    heading: "KEMBALI BISNIS DI JAKARTA",
    content: `Setelah pertemuannya dengan Sang Guru, Anand Krishna kembali ke Jakarta. Ia mencoba menjalani kehidupan bisnisnya seperti dulu, sambil tetap berjuang melawan penyakitnya.

Namun ia mulai merasakan bahwa ada yang berubah dalam dirinya. Prioritas-prioritas yang dulu tampak sangat penting kini terasa berbeda. Pertanyaan-pertanyaan yang dulu tidak pernah ia pikirkan kini menghantui pikirannya.

Apa sesungguhnya tujuan hidupnya? Apakah semua yang telah ia bangun - kekayaan, status, perusahaan - benar-benar bermakna? Apa yang akan ia tinggalkan di dunia ini?

Semakin hari, semakin ia merasakan bahwa bisnis dan kekayaan tidak lagi mampu memberikan kepuasan atau kedamaian batin yang ia cari.`,
  },
  {
    heading: "MELEPASKAN PERUSAHAAN/PABRIK",
    content: `Keputusan besar itu akhirnya datang. Anand Krishna memutuskan untuk melepaskan seluruh kerajaan bisnisnya.

Bagi banyak orang di sekitarnya, ini adalah keputusan yang tidak masuk akal. Di tengah penyakit berat yang ia derita, mengapa harus melepaskan sumber kekayaan dan keamanan finansialnya?

Namun bagi Anand Krishna, melepaskan bisnis adalah langkah yang justru terasa membebaskan. Beban yang selama ini ia pikul - tekanan untuk terus berkembang, tanggung jawab yang tak pernah berakhir, persaingan yang melelahkan - semuanya terasa lenyap.

Ia mendistribusikan asetnya dan membulatkan tekad untuk memulai babak baru dalam hidupnya - babak yang berpusat pada pencarian makna sejati, bukan akumulasi materi.`,
  },
  {
    heading: "KEMBALI MENEMUI SANG GURU",
    content: `Dengan tangan yang kini kosong dari harta benda, namun hati yang terasa lebih ringan dari sebelumnya, Anand Krishna kembali menemui Sang Guru.

Kali ini perjalanannya terasa berbeda. Bukan lagi seorang pengusaha sukses yang mencari solusi untuk masalah kesehatannya, melainkan seorang peziarah yang tulus sedang mencari makna dan kebijaksanaan.

Sang Guru mengajarkan kepadanya berbagai teknik meditasi mendalam, pengetahuan tentang prana dan energi kehidupan, serta pemahaman tentang hubungan antara pikiran, tubuh, dan jiwa yang jauh melampaui apa yang diajarkan oleh ilmu kedokteran konvensional.

"Penyakitmu bukan musuhmu," kata Sang Guru. "Ia adalah gurumu yang paling keras. Dengarkan apa yang ingin ia sampaikan."`,
  },
  {
    heading: "BERTEMU DENGAN LAMA MISTERIUS",
    content: `Dalam perjalanannya di India dan Tibet, Anand Krishna bertemu dengan seorang Lama misterius yang memberikan petunjuk-petunjuk penting.

Lama itu, yang mengetahui kondisi Anand Krishna tanpa diberitahu, berbicara tentang kekuatan pikiran yang luar biasa dalam proses penyembuhan, tentang energi kosmis yang mengalir di alam semesta dan bagaimana manusia bisa menyelaraskan diri dengannya, serta tentang pentingnya menerima apa pun yang terjadi - termasuk kematian - dengan hati yang terbuka dan penuh kedamaian.

"Yang menahan kesembuhan bukanlah penyakitnya," kata Lama itu, "melainkan ketakutan dan penolakan terhadap kenyataan."

Kata-kata itu menghunjam jauh ke dalam diri Anand Krishna.`,
  },
  {
    heading: "TEMPAT YANG SANGAT INDAH UNTUK MATI",
    content: `Dalam perjalanannya melewati pegunungan Himalaya, Anand Krishna menemukan sebuah tempat yang sangat menakjubkan keindahannya - lembah yang tenang, dikelilingi puncak-puncak salju yang berkilau, dengan udara yang jernih dan sunyi yang seolah menembus jiwa.

Di tempat itulah, untuk pertama kalinya, ia benar-benar berhadapan dengan kemungkinan kematiannya sendiri - bukan dengan rasa takut, melainkan dengan ketenangan yang aneh.

"Jika ini adalah tempat yang ditakdirkan untukku untuk meninggalkan tubuh ini," pikirnya, "maka itu adalah sebuah anugerah. Tidak ada tempat yang lebih indah untuk melepaskan kehidupan ini."

Paradoksnya, justru ketika ia bisa menerima kematian dengan damai itulah, sesuatu dalam dirinya mulai berubah.`,
  },
  {
    heading: "MENERIMA KEMATIAN DENGAN SENYUMAN",
    content: `Proses penerimaan itu bukan datang dalam sekejap. Ini adalah perjalanan batin yang panjang dan mendalam - menghadapi semua ketakutan, penyesalan, keinginan yang belum terpenuhi, dan pertanyaan-pertanyaan eksistensial yang paling mendasar.

Namun perlahan-lahan, Anand Krishna berhasil mencapai kedamaian batin yang sesungguhnya. Bukan karena ia tidak peduli pada hidupnya, melainkan karena ia telah menemukan sesuatu yang jauh lebih berharga dari kehidupan fisik semata.

Ia menemukan bahwa ada dimensi keberadaan yang jauh melampaui tubuh - sesuatu yang tidak bisa dirusak oleh penyakit apapun, tidak bisa direnggut oleh kematian apapun.

Dengan pemahaman itu, ia bisa tersenyum menghadapi apapun yang akan datang.`,
  },
  {
    heading: "SEMBUH SECARA AJAIB",
    content: `Yang terjadi kemudian mengejutkan semua orang, termasuk para dokter yang telah memberikan vonis kematian.

Secara perlahan namun pasti, kondisi Anand Krishna mulai membaik. Sel-sel darahnya yang kacau mulai kembali normal. Tubuhnya yang lemah mulai mendapatkan kembali kekuatannya. Pemeriksaan demi pemeriksaan menunjukkan hasil yang semakin menggembirakan.

Para dokter tidak bisa memberikan penjelasan medis yang memuaskan untuk apa yang terjadi. Dari sudut pandang ilmu kedokteran, kesembuhan seperti ini seharusnya tidak mungkin.

Namun Anand Krishna memahami apa yang telah terjadi. Ketika ia berhasil melepaskan ketakutan, keserakahan, dan segala beban emosional yang selama ini ia pikul - ketika ia benar-benar berserah diri dan menerima apa pun yang akan terjadi - tubuhnya mendapatkan kondisi yang dibutuhkan untuk memulihkan diri sendiri.

Kesembuhan itu bukan datang dari obat-obatan atau prosedur medis tertentu. Ini adalah kesembuhan holistik - yang menyentuh tubuh, pikiran, dan jiwa sekaligus.`,
  },
  {
    heading: "BERBAGI RASA",
    content: `Sembuh dari leukemia, Anand Krishna tidak kembali ke dunia bisnis. Ia telah menemukan panggilannya yang sesungguhnya: berbagi pengalaman dan kebijaksanaan yang ia peroleh dengan sebanyak mungkin orang.

Ia mendirikan Anand Ashram sebagai pusat pengembangan diri dan spiritualitas. Ia mulai menulis buku - satu demi satu, hingga kini sudah lebih dari 170 judul yang telah ia hasilkan.

Ia mengembangkan berbagai program yang memadukan teknik-teknik meditasi, yoga, dan pengembangan diri dari berbagai tradisi spiritual dunia, disesuaikan dengan kebutuhan manusia modern Indonesia.

Pengalamannya dengan leukemia menjadi fondasi dari filosofi kesehatan holistik yang ia ajarkan: bahwa kesehatan sejati mencakup tubuh, pikiran, dan jiwa; bahwa penyakit seringkali adalah pesan dari tubuh dan jiwa yang perlu didengarkan; bahwa proses penyembuhan yang sesungguhnya harus menyentuh semua dimensi kemanusiaan kita.

Inilah semangat yang kini hidup dalam Rumah Sehat Holistik Satu Bumi - warisan nyata dari perjalanan Anand Krishna menuju kesembuhan dan kebijaksanaan.

"Saya sembuh bukan hanya dari leukemia," kata Anand Krishna, "saya sembuh dari semua ilusi dan kesalahpahaman tentang apa sesungguhnya kehidupan ini. Dan itulah kesembuhan yang paling berharga."`,
  },
];

export default function SembuhDariLeukimiaPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#D8F3DC] py-16 px-4 text-center">
        <p className="text-[#52B788] font-semibold mb-2">Anand Krishna</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1B4332]">Sembuh dari Leukimia</h1>
      </section>

      {/* Intro */}
      <section className="py-10 px-4 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-600 leading-relaxed text-center italic">
            Kisah nyata perjalanan Anand Krishna menghadapi leukemia dan menemukan makna sejati dari kesehatan holistik — sebuah perjalanan yang menginspirasi lahirnya Rumah Sehat Holistik Satu Bumi.
          </p>
        </div>
      </section>

      {/* Sections */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          {sections.map((section, i) => (
            <div key={i} className="border-l-4 border-[#52B788] pl-6">
              <h2 className="text-xl font-bold text-[#1B4332] mb-4 uppercase tracking-wide">
                {section.heading}
              </h2>
              <div className="space-y-3">
                {section.content.split("\n\n").map((para, j) => (
                  <p key={j} className="text-gray-700 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 bg-[#D8F3DC]">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-[#1B4332] mb-4">
            Rasakan Manfaat Pendekatan Holistik
          </h3>
          <p className="text-gray-700 mb-6">
            Terinspirasi dari perjalanan kesembuhan Anand Krishna, Rumah Sehat Holistik Satu Bumi hadir untuk membantu Anda mencapai kesehatan sejati — tubuh, pikiran, dan jiwa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/layanan"
              className="px-8 py-3 bg-[#2D6A4F] text-white font-semibold rounded-lg hover:bg-[#1B4332] transition-colors"
            >
              Lihat Layanan Kami
            </Link>
            <Link
              href="/anand-krishna"
              className="px-8 py-3 border-2 border-[#2D6A4F] text-[#2D6A4F] font-semibold rounded-lg hover:bg-[#2D6A4F] hover:text-white transition-colors"
            >
              Tentang Anand Krishna
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
