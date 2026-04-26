"use client";

import { useState } from "react";
import Link from "next/link";

const WA_LINK = "https://wa.me/628166772250";

const navItems = [
  { label: "Beranda", href: "/" },
  {
    label: "Anand Krishna",
    dropdown: [
      { label: "Anand Krishna", href: "/anand-krishna" },
      { label: "Sembuh dari Leukimia", href: "/sembuh-dari-leukimia" },
    ],
  },
  {
    label: "Tentang Kami",
    dropdown: [
      { label: "Tentang Kami", href: "/tentang-kami" },
      { label: "Inspirator Kami", href: "/inspirator-kami" },
      { label: "Yayasan Anand Ashram", href: "/yayasan-anand-ashram" },
    ],
  },
  { label: "Layanan", href: "/layanan" },
  { label: "Artikel", href: "/artikel" },
  { label: "Kontak", href: "/kontak" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-tight">
            <span className="text-lg font-bold text-[#2D6A4F] leading-tight">
              Rumah Sehat Holistik Satu Bumi
            </span>
            <span className="text-xs text-gray-500">
              Perjalanan Menuju Kesehatan Holistik Secara Alami
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item) =>
              item.dropdown ? (
                <div key={item.label} className="dropdown relative">
                  <button className="flex items-center gap-1 text-gray-700 hover:text-[#2D6A4F] font-medium transition-colors text-sm">
                    {item.label}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="dropdown-menu hidden absolute top-full left-0 mt-1 bg-white shadow-lg rounded-lg py-2 min-w-[200px] border border-gray-100 z-50">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#D8F3DC] hover:text-[#2D6A4F] transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className="text-gray-700 hover:text-[#2D6A4F] font-medium transition-colors text-sm"
                >
                  {item.label}
                </Link>
              )
            )}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-4 py-2 bg-[#2D6A4F] text-white text-sm font-semibold rounded-lg hover:bg-[#1B4332] transition-colors"
            >
              Hubungi Kami
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="lg:hidden p-2 text-gray-700 hover:text-[#2D6A4F]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-2">
          {navItems.map((item) =>
            item.dropdown ? (
              <div key={item.label}>
                <button
                  className="w-full flex items-center justify-between text-gray-700 hover:text-[#2D6A4F] font-medium py-2 text-sm"
                  onClick={() =>
                    setMobileDropdown(mobileDropdown === item.label ? null : item.label)
                  }
                >
                  {item.label}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileDropdown === item.label && (
                  <div className="pl-4 space-y-1 mt-1">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block py-2 text-sm text-gray-600 hover:text-[#2D6A4F]"
                        onClick={() => setMobileOpen(false)}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href!}
                className="block text-gray-700 hover:text-[#2D6A4F] font-medium py-2 text-sm"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            )
          )}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-3 px-4 py-2 bg-[#2D6A4F] text-white text-sm font-semibold rounded-lg text-center hover:bg-[#1B4332] transition-colors"
          >
            Hubungi Kami
          </a>
        </div>
      )}
    </nav>
  );
}
