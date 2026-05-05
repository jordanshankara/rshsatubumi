import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getArticleBySlug, getAllSlugs } from "@/lib/articles";
import { images } from "@/lib/images";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: `${article.title} - Rumah Sehat Holistik Satu Bumi`,
    description: article.excerpt,
  };
}

function renderContent(content: string[]) {
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];
  let key = 0;

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={key++} className="list-disc list-outside ml-6 space-y-1 my-4 text-gray-700">
          {listItems.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  for (const line of content) {
    if (line.startsWith("## ")) {
      flushList();
      elements.push(
        <h2 key={key++} className="text-2xl font-bold mt-8 mb-3 text-[#0d3d1a]">
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      flushList();
      elements.push(
        <h3 key={key++} className="text-xl font-semibold mt-6 mb-2 text-[#1a6b2f]">
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith("- ")) {
      listItems.push(line.slice(2));
    } else {
      flushList();
      elements.push(
        <p key={key++} className="text-gray-700 leading-relaxed my-3">
          {line}
        </p>
      );
    }
  }
  flushList();
  return elements;
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <>
      {/* Hero image */}
      {images.articles[slug] && (
        <div className="relative h-72 sm:h-96 overflow-hidden">
          <Image
            src={images.articles[slug]}
            alt={article.title}
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-green-950/70 to-transparent" />
        </div>
      )}

      {/* Header */}
      <section className="relative overflow-hidden py-16 px-4" style={{ background: "linear-gradient(135deg, #b7e1c4 0%, #d4edda 35%, #e8f5e9 65%, #f1f8e9 100%)" }}>
        <div className="blob absolute -top-20 right-0 w-96 h-96 bg-green-300/35" />
        <div className="max-w-3xl mx-auto relative">
          <Link
            href="/artikel"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a6b2f] hover:text-[#f97316] transition-colors mb-6"
          >
            ← Kembali ke Artikel
          </Link>

          <div className="flex flex-wrap gap-2 mb-4">
            {article.categories.map((cat) => (
              <span key={cat} className="text-xs px-3 py-1 rounded-full font-semibold bg-green-100 text-[#1a6b2f]">
                {cat}
              </span>
            ))}
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0d3d1a] mb-4 leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>{article.date}</span>
            {article.author && <span>Oleh {article.author}</span>}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 bg-white relative overflow-hidden">
        <div className="blob absolute top-0 right-0 w-72 h-72 bg-green-100/50" />
        <div className="max-w-3xl mx-auto relative">
          <div className="glass-card rounded-2xl p-8 sm:p-10">
            <div>{renderContent(article.content)}</div>
          </div>

          <div className="mt-8 glass-card rounded-2xl p-6 sm:p-8">
            <p className="text-gray-600 mb-5 text-sm">
              Ingin berkonsultasi lebih lanjut? Hubungi kami sekarang.
            </p>
            <a
              href="http://api.whatsapp.com/send?phone=62816677225"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#f97316] text-white font-semibold rounded-xl hover:bg-[#ea6d0a] transition-all shadow-[0_4px_12px_rgba(249,115,22,0.35)]"
            >
              Hubungi via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
