import { prisma } from "@/lib/db";
import Link from "next/link";
import ArticleActions from "@/components/admin/ArticleActions";

interface Props {
  searchParams: Promise<{ status?: string }>;
}

export default async function ArtikelPage({ searchParams }: Props) {
  const { status } = await searchParams;

  const articles = await prisma.article.findMany({
    where: {
      ...(status === "published" ? { status: "PUBLISHED" } : status === "draft" ? { status: "DRAFT" } : {}),
    },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      status: true,
      updatedAt: true,
      categories: { select: { name: true } },
      author: { select: { name: true } },
    },
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Artikel</h1>
        <Link
          href="/admin/artikel/baru"
          className="bg-[#2d6a4f] hover:bg-[#245a42] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition"
        >
          + Tulis Baru
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {[
          { label: "Semua", value: "" },
          { label: "Dipublikasikan", value: "published" },
          { label: "Draft", value: "draft" },
        ].map((f) => (
          <Link
            key={f.value}
            href={f.value ? `/admin/artikel?status=${f.value}` : "/admin/artikel"}
            className={`text-sm px-3 py-1.5 rounded-lg font-medium transition ${
              (status ?? "") === f.value
                ? "bg-[#2d6a4f] text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            {f.label}
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {articles.length === 0 ? (
          <div className="py-16 text-center text-sm text-gray-400">Belum ada artikel.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-3 sm:px-6 py-3 font-medium text-gray-500">Judul</th>
                <th className="text-left px-3 sm:px-6 py-3 font-medium text-gray-500 hidden md:table-cell">Penulis</th>
                <th className="text-left px-3 sm:px-6 py-3 font-medium text-gray-500 hidden lg:table-cell">Diperbarui</th>
                <th className="text-left px-3 sm:px-6 py-3 font-medium text-gray-500 hidden sm:table-cell">Status</th>
                <th className="px-3 sm:px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {articles.map((article) => (
                <tr key={article.id} className="hover:bg-gray-50 transition">
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <Link
                      href={`/admin/artikel/${article.id}/edit`}
                      className="font-medium text-gray-800 hover:text-[#2d6a4f] line-clamp-2 block"
                    >
                      {article.title}
                    </Link>
                    {article.categories.length > 0 && (
                      <p className="text-xs text-gray-400 mt-0.5">
                        {article.categories.map((c) => c.name).join(" · ")}
                      </p>
                    )}
                    <span className={`inline-flex mt-1 text-xs font-medium px-2 py-0.5 rounded-full sm:hidden ${
                      article.status === "PUBLISHED" ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"
                    }`}>
                      {article.status === "PUBLISHED" ? "Dipublikasikan" : "Draft"}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-gray-500 hidden md:table-cell">{article.author.name}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-gray-500 hidden lg:table-cell">
                    {new Date(article.updatedAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 hidden sm:table-cell">
                    <span className={`inline-flex text-xs font-medium px-2.5 py-1 rounded-full ${
                      article.status === "PUBLISHED" ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"
                    }`}>
                      {article.status === "PUBLISHED" ? "Dipublikasikan" : "Draft"}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-right">
                    <ArticleActions id={article.id} slug={article.slug} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
