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
    <nav className="sticky top-0 z-50 bg-white/75 backdrop-blur-md border-b border-white/50 shadow-[0_2px_16px_rgba(13,61,26,0.08)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 leading-tight group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1a6b2f] to-[#52c273] flex items-center justify-center flex-shrink-0 shadow-md">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 2-13.26 6.41L6 8l-1.5-3.5A.79.79 0 003.1 4L2 5.1c.18.18 8 8 15 2.9z"/>
              </svg>
            </div>
            <div>
              <span className="text-base font-bold text-[#0d3d1a] leading-tight block group-hover:text-[#1a6b2f] transition-colors">
                Rumah Sehat Holistik Satu Bumi
              </span>
              <span className="text-xs text-gray-500 block">
                Perjalanan Menuju Kesehatan Holistik Secara Alami
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-5">
            {navItems.map((item) =>
              item.dropdown ? (
                <div key={item.label} className="dropdown relative">
                  <button className="flex items-center gap-1 text-gray-700 hover:text-[#1a6b2f] font-medium transition-colors text-sm py-1">
                    {item.label}
                    <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="dropdown-menu hidden absolute top-full left-0 pt-2 z-50">
                    <div className="glass-card rounded-xl py-2 min-w-[200px] shadow-[0_8px_24px_rgba(13,61,26,0.15)]">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#e8f5e9] hover:text-[#1a6b2f] transition-colors rounded-lg mx-1"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className="text-gray-700 hover:text-[#1a6b2f] font-medium transition-colors text-sm relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#f97316] rounded-full transition-all duration-300 group-hover:w-full" />
                </Link>
              )
            )}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-5 py-2.5 bg-[#f97316] text-white text-sm font-semibold rounded-xl hover:bg-[#ea6d0a] transition-all hover:scale-105 shadow-[0_4px_12px_rgba(249,115,22,0.35)]"
            >
              Hubungi Kami
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="lg:hidden p-2 text-gray-700 hover:text-[#1a6b2f] rounded-lg hover:bg-[#e8f5e9] transition-colors"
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
        <div className="lg:hidden glass-card border-t border-white/30 px-4 py-4 space-y-1">
          {navItems.map((item) =>
            item.dropdown ? (
              <div key={item.label}>
                <button
                  className="w-full flex items-center justify-between text-gray-700 hover:text-[#1a6b2f] font-medium py-2.5 px-3 rounded-xl hover:bg-[#e8f5e9] text-sm transition-colors"
                  onClick={() =>
                    setMobileDropdown(mobileDropdown === item.label ? null : item.label)
                  }
                >
                  {item.label}
                  <svg className="w-4 h-4 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileDropdown === item.label && (
                  <div className="pl-4 space-y-1 mt-1 border-l-2 border-[#52c273] ml-3">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block py-2 px-3 text-sm text-gray-600 hover:text-[#1a6b2f] rounded-lg hover:bg-[#e8f5e9] transition-colors"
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
                className="block text-gray-700 hover:text-[#1a6b2f] font-medium py-2.5 px-3 rounded-xl hover:bg-[#e8f5e9] text-sm transition-colors"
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
            className="block mt-3 px-4 py-3 bg-[#f97316] text-white text-sm font-semibold rounded-xl text-center hover:bg-[#ea6d0a] transition-colors shadow-[0_4px_12px_rgba(249,115,22,0.3)]"
          >
            Hubungi Kami
          </a>
        </div>
      )}
    </nav>
  );
}
