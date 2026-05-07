import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/db";
import { images } from "@/lib/images";

export const metadata = {
  title: "Artikel - Rumah Sehat Holistik Satu Bumi",
  description: "Artikel kesehatan holistik dari Rumah Sehat Holistik Satu Bumi",
};

export const revalidate = 60;

export default async function ArtikelPage() {
  const articles = await prisma.article.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    select: {
      slug: true,
      title: true,
      excerpt: true,
      coverImage: true,
      publishedAt: true,
      categories: { select: { name: true } },
    },
  });

  return (
    <>
      <section className="relative overflow-hidden py-28 px-4 text-center">
        <Image src={images.greenHeader} alt="" fill className="object-cover object-center" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-green-950/75 via-green-900/65 to-green-950/80" />
        <div className="relative z-10">
          <span className="text-[#f97316] uppercase tracking-widest text-xs font-bold block mb-3">Edukasi</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">Artikel Kesehatan</h1>
          <p className="text-green-200 text-lg max-w-md mx-auto">Informasi dan edukasi kesehatan holistik untuk Anda</p>
        </div>
      </section>

      <section className="py-20 px-4 bg-white relative overflow-hidden">
        <div className="blob absolute top-10 right-10 w-80 h-80 bg-green-100/50" />
        <div className="blob absolute bottom-10 left-10 w-64 h-64 bg-emerald-100/40" />
        <div className="max-w-6xl mx-auto relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => {
              const dateStr = article.publishedAt
                ? new Date(article.publishedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
                : "";
              const coverSrc = article.coverImage || images.articles[article.slug] || null;

              return (
                <article
                  key={article.slug}
                  className="glass-card rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(13,61,26,0.18)] transition-all duration-300 group"
                >
                  {coverSrc && (
                    <div className="relative h-48 overflow-hidden">
                      <Image src={coverSrc} alt={article.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-green-950/50 to-transparent" />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {article.categories.map((cat) => (
                        <span key={cat.name} className="text-xs px-2.5 py-1 rounded-full font-semibold bg-green-50 text-[#1a6b2f]">
                          {cat.name}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-base font-bold text-[#0d3d1a] mb-2 leading-snug">
                      <Link href={`/artikel/${article.slug}`} className="hover:text-[#1a6b2f] transition-colors">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">{article.excerpt}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">{dateStr}</span>
                      <Link href={`/artikel/${article.slug}`} className="font-semibold text-[#f97316] hover:text-[#ea6d0a] transition-colors">
                        Baca Selengkapnya →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
