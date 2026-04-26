import Link from "next/link";
import { articles } from "@/lib/articles";

export const metadata = {
  title: "Artikel - Rumah Sehat Holistik Satu Bumi",
  description: "Artikel kesehatan holistik dari Rumah Sehat Holistik Satu Bumi",
};

export default function ArtikelPage() {
  const sorted = [...articles].sort(
    (a, b) => new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime()
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--primary)" }}>
        Artikel
      </h1>
      <p className="text-gray-600 mb-10">
        Informasi dan edukasi kesehatan holistik untuk Anda
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sorted.map((article) => (
          <article
            key={article.slug}
            className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="p-5">
              <div className="flex flex-wrap gap-2 mb-3">
                {article.categories.map((cat) => (
                  <span
                    key={cat}
                    className="text-xs px-2 py-1 rounded-full font-medium"
                    style={{
                      backgroundColor: "var(--primary-bg)",
                      color: "var(--primary)",
                    }}
                  >
                    {cat}
                  </span>
                ))}
              </div>

              <h2 className="text-lg font-semibold text-gray-800 mb-2 leading-snug">
                <Link
                  href={`/artikel/${article.slug}`}
                  className="hover:underline"
                  style={{ color: "var(--primary-dark)" }}
                >
                  {article.title}
                </Link>
              </h2>

              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {article.excerpt}
              </p>

              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>{article.date}</span>
                <Link
                  href={`/artikel/${article.slug}`}
                  className="font-medium hover:underline"
                  style={{ color: "var(--primary)" }}
                >
                  Baca Selengkapnya →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
