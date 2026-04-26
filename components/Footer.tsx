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
    <footer className="bg-[#1B4332] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-2">Rumah Sehat Holistik Satu Bumi</h3>
            <p className="text-[#D8F3DC] text-sm mb-4">Perjalanan Menuju Kesehatan Holistik Secara Alami</p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#52B788]">Kontak Kami</h4>
            <ul className="space-y-2 text-sm text-[#D8F3DC]">
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@rshsatubumi.id</span>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+62 816-677-225</span>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Senin - Sabtu : 09.00 - 16.00</span>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#52B788]">Tautan</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) =>
                link.external ? (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#D8F3DC] hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ) : (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#D8F3DC] hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#2D6A4F] text-center text-sm text-[#D8F3DC]">
          &copy; 2025 Rumah Sehat Holistik Satu Bumi. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
