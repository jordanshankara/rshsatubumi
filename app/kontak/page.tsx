const WA_LINK = "https://wa.me/628166772250";

export default function KontakPage() {
  return (
    <>
      {/* Header */}
      <section className="gradient-hero relative overflow-hidden py-20 px-4 text-center">
        <div className="blob absolute -top-20 right-0 w-96 h-96 bg-green-300/35" />
        <div className="blob absolute bottom-0 left-0 w-72 h-72 bg-emerald-200/30" />
        <div className="relative">
          <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold block mb-3">Contact</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d3d1a] mb-3">Hubungi Kami</h1>
          <p className="text-gray-600 text-lg max-w-md mx-auto">Kami siap membantu perjalanan kesehatan holistik Anda</p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 px-4 bg-white relative overflow-hidden">
        <div className="blob absolute top-10 right-10 w-80 h-80 bg-green-100/60" />
        <div className="blob absolute bottom-10 left-10 w-72 h-72 bg-emerald-100/50" />
        <div className="max-w-6xl mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Info */}
            <div>
              <h2 className="text-2xl font-bold text-[#0d3d1a] mb-8">Informasi Kontak</h2>
              <div className="space-y-5">
                {/* Address */}
                <div className="glass-card rounded-2xl p-5 flex items-start gap-4 hover:-translate-y-0.5 transition-transform">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1a6b2f] to-[#52c273] flex items-center justify-center flex-shrink-0 shadow-[0_4px_12px_rgba(26,107,47,0.3)]">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0d3d1a] mb-1">Alamat</h3>
                    <p className="text-gray-600 text-sm">Jl. Raya Bukit Pelangi Km. 2</p>
                    <p className="text-gray-600 text-sm">Gadog Ciawi – Bogor</p>
                  </div>
                </div>

                {/* Email */}
                <div className="glass-card rounded-2xl p-5 flex items-start gap-4 hover:-translate-y-0.5 transition-transform">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#f97316] to-[#ea6d0a] flex items-center justify-center flex-shrink-0 shadow-[0_4px_12px_rgba(249,115,22,0.3)]">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0d3d1a] mb-1">Email</h3>
                    <a href="mailto:rshsatubumi@gmail.com" className="text-[#1a6b2f] hover:text-[#f97316] transition-colors text-sm font-medium">
                      rshsatubumi@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="glass-card rounded-2xl p-5 flex items-start gap-4 hover:-translate-y-0.5 transition-transform">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2d9348] to-[#52c273] flex items-center justify-center flex-shrink-0 shadow-[0_4px_12px_rgba(45,147,72,0.3)]">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0d3d1a] mb-1">Phone / WhatsApp</h3>
                    <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="text-[#1a6b2f] hover:text-[#f97316] transition-colors text-sm font-medium">
                      +62 816-677-225
                    </a>
                  </div>
                </div>

                {/* Jam Operasional */}
                <div className="glass-card rounded-2xl p-5 flex items-start gap-4 hover:-translate-y-0.5 transition-transform">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0d3d1a] to-[#1a6b2f] flex items-center justify-center flex-shrink-0 shadow-[0_4px_12px_rgba(13,61,26,0.3)]">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0d3d1a] mb-1">Jam Operasional</h3>
                    <p className="text-gray-600 text-sm">Senin – Sabtu</p>
                    <p className="text-gray-600 text-sm">09.00 – 16.00 WIB</p>
                  </div>
                </div>

                {/* Social Media */}
                <div className="glass-card rounded-2xl p-5">
                  <h3 className="font-bold text-[#0d3d1a] mb-3">Media Sosial</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Instagram", "TikTok", "Facebook"].map((s) => (
                      <span key={s} className="px-4 py-1.5 rounded-full text-sm font-semibold text-[#1a6b2f] border border-[#1a6b2f]/30 bg-green-50 hover:bg-[#1a6b2f] hover:text-white transition-colors cursor-pointer">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Map + CTA */}
            <div className="space-y-6">
              {/* Map Placeholder */}
              <div className="glass-card rounded-2xl overflow-hidden h-64 flex items-center justify-center relative">
                <div className="blob absolute -top-10 -right-10 w-40 h-40 bg-green-200/50" />
                <div className="relative text-center text-[#1a6b2f] px-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1a6b2f] to-[#52c273] flex items-center justify-center mx-auto mb-3 shadow-[0_4px_12px_rgba(26,107,47,0.3)]">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <p className="font-semibold text-[#0d3d1a] text-lg">Rumah Sehat Holistik Satu Bumi</p>
                  <p className="text-sm text-gray-500 mt-1">Jl. Raya Bukit Pelangi Km. 2</p>
                  <p className="text-sm text-gray-500">Gadog Ciawi – Bogor</p>
                  <a
                    href="https://maps.google.com/?q=Gadog+Ciawi+Bogor"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-sm font-semibold text-[#f97316] hover:underline"
                  >
                    Buka di Google Maps →
                  </a>
                </div>
              </div>

              {/* WA CTA */}
              <div className="relative overflow-hidden rounded-2xl p-8 text-white text-center" style={{ background: "linear-gradient(135deg, #0d3d1a, #1a6b2f)" }}>
                <div className="blob absolute -top-10 -right-10 w-40 h-40 bg-green-400/20" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Konsultasi via WhatsApp</h3>
                  <p className="text-green-200 mb-6 text-sm">
                    Tim kami siap menjawab pertanyaan Anda dan membantu menjadwalkan sesi konsultasi.
                  </p>
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-3 bg-[#f97316] text-white font-bold rounded-xl hover:bg-[#ea6d0a] transition-all shadow-[0_4px_12px_rgba(249,115,22,0.4)]"
                  >
                    Chat WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
