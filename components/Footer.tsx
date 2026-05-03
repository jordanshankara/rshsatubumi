import Link from "next/link";

const footerLinks = [
  { label: "Anand Krishna", href: "/anand-krishna" },
  { label: "Yayasan Anand Ashram", href: "/yayasan-anand-ashram" },
  { label: "Anand Ashram Jakarta", href: "https://anandashram.or.id", external: true },
  { label: "Anand Ashram Ubud", href: "https://anandashramubud.com", external: true },
  { label: "Anand Krishna Centre Kuta", href: "#", external: false },
  { label: "Anand Krishna Centre Singaraja", href: "#", external: false },
  { label: "One Earth Retreat Centre Bogor", href: "#", external: false },
];

export default function Footer() {
  return (
    <footer style={{ background: "linear-gradient(135deg, #0a2e15 0%, #0d3d1a 50%, #122b1a 100%)" }} className="text-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-green-700/20 blob" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-600/15 blob" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2d9348] to-[#52c273] flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 2-13.26 6.41L6 8l-1.5-3.5A.79.79 0 003.1 4L2 5.1c.18.18 8 8 15 2.9z"/>
                </svg>
              </div>
              <h3 className="text-lg font-bold leading-tight">Rumah Sehat Holistik Satu Bumi</h3>
            </div>
            <p className="text-green-300/80 text-sm mb-5 leading-relaxed">
              Perjalanan Menuju Kesehatan Holistik Secara Alami — Tubuh, Pikiran & Jiwa
            </p>
            <div className="flex gap-3">
              {["IG", "TT", "FB"].map((s) => (
                <div key={s} className="w-8 h-8 rounded-full glass-dark flex items-center justify-center text-xs font-bold text-green-300 hover:text-white hover:border-white/30 cursor-pointer transition-colors">
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-base font-semibold mb-5 text-[#52c273]">Kontak Kami</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg glass-dark flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3.5 h-3.5 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-green-100/80">info@rshsatubumi.id</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg glass-dark flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3.5 h-3.5 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span className="text-green-100/80">+62 816-677-225</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg glass-dark flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3.5 h-3.5 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-green-100/80">Senin – Sabtu : 09.00 – 16.00</span>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-base font-semibold mb-5 text-[#52c273]">Tautan</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) =>
                link.external ? (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-green-100/70 hover:text-[#f97316] transition-colors flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-green-500 flex-shrink-0" />
                      {link.label}
                    </a>
                  </li>
                ) : (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-green-100/70 hover:text-[#f97316] transition-colors flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-green-500 flex-shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-green-100/50">
            &copy; 2025 Rumah Sehat Holistik Satu Bumi. All rights reserved.
          </p>
          <p className="text-xs text-green-100/30">Dibawah Naungan Yayasan Manusia Sehat Anand Krishna</p>
        </div>
      </div>
    </footer>
  );
}
