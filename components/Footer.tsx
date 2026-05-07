import Link from "next/link";
import Image from "next/image";

const footerLinks = [
  { label: "Anand Krishna", href: "/anand-krishna" },
  { label: "Yayasan Anand Ashram", href: "/yayasan-anand-ashram" },
  { label: "Anand Ashram Jakarta", href: "https://anandashram.or.id", external: true },
  { label: "Anand Ashram Ubud", href: "https://anandashramubud.com", external: true },
  { label: "Anand Krishna Centre Kuta", href: "https://akcbali.org/", external: true },
  { label: "Anand Krishna Centre Singaraja", href: "#", external: false },
  { label: "Anand Krishna Centre Joglosemar", href: "https://yogameditasi.com", external: true },
  { label: "One Earth Yoga & Meditation Retreat Centre Bogor", href: "https://oneearthretreat.com", external: true },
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
            <div className="mb-4">
              <Image
                src="/assets/logo/logo-rec-white.png"
                alt="Rumah Sehat Holistik Satu Bumi"
                width={200}
                height={52}
                className="object-contain h-12 w-auto"
              />
            </div>
            <p className="text-green-300/80 text-sm mb-5 leading-relaxed">
              Perjalanan Menuju Kesehatan Holistik Secara Alami — Tubuh, Pikiran & Jiwa
            </p>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/rshsatubumi/" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full glass-dark flex items-center justify-center text-green-300 hover:text-white transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="https://www.tiktok.com/@rshsatubumi" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full glass-dark flex items-center justify-center text-green-300 hover:text-white transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z"/>
                </svg>
              </a>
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
              <li className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg glass-dark flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3.5 h-3.5 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-green-100/80">Jl. Bukit Pelangi KM 2,<br />Gn. Geulis, Sukaraja, Bogor</span>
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
            &copy; 2026 Rumah Sehat Holistik Satu Bumi. All rights reserved.
          </p>
          <p className="text-xs text-green-100/30">Dibawah Naungan Yayasan Manusia Sehat Anand Krishna</p>
        </div>
      </div>
    </footer>
  );
}
