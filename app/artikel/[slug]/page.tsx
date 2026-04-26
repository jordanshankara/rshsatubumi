import { notFound } from "next/navigation";
import Link from "next/link";
import { getArticleBySlug, getAllSlugs } from "@/lib/articles";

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
        <h2
          key={key++}
          className="text-2xl font-bold mt-8 mb-3"
          style={{ color: "var(--primary)" }}
        >
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      flushList();
      elements.push(
        <h3
          key={key++}
          className="text-xl font-semibold mt-6 mb-2 text-gray-800"
        >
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
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Link
        href="/artikel"
        className="text-sm hover:underline mb-6 inline-block"
        style={{ color: "var(--primary)" }}
      >
        ← Kembali ke Artikel
      </Link>

      <div className="flex flex-wrap gap-2 mb-4">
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

      <h1 className="text-3xl font-bold text-gray-900 mb-3 leading-tight">
        {article.title}
      </h1>

      <div className="flex items-center gap-4 text-sm text-gray-500 mb-8 pb-6 border-b border-gray-200">
        <span>{article.date}</span>
        {article.author && <span>Oleh {article.author}</span>}
      </div>

      <div className="prose-custom">{renderContent(article.content)}</div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-gray-600 mb-4">
          Ingin berkonsultasi lebih lanjut? Hubungi kami sekarang.
        </p>
        <a
          href="https://wa.me/628166772250"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 rounded-lg text-white font-semibold transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--primary)" }}
        >
          Hubungi via WhatsApp
        </a>
      </div>
    </div>
  );
}
