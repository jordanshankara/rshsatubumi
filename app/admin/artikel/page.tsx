import { prisma } from "@/lib/db";
import Link from "next/link";
import ArticleActions from "@/components/admin/ArticleActions";

interface Props {
  searchParams: Promise<{ status?: string; search?: string; page?: string }>;
}

const PAGE_SIZE = 20

export default async function ArtikelPage({ searchParams }: Props) {
  const { status = "", search = "", page = "1" } = await searchParams;
  const pageNum = Math.max(1, parseInt(page, 10))

  const where: any = {}
  if (status === "published") where.status = "PUBLISHED"
  if (status === "draft") where.status = "DRAFT"
  if (search) {
    where.OR = [
      { title: { contains: search } },
      { slug: { contains: search } },
    ]
  }

  const [articles, total] = await Promise.all([
    prisma.article.findMany({
      where,
      orderBy: { updatedAt: "desc" },
      skip: (pageNum - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      select: {
        id: true,
        title: true,
        slug: true,
        status: true,
        updatedAt: true,
        categories: { select: { name: true } },
        author: { select: { name: true } },
      },
    }),
    prisma.article.count({ where }),
  ])

  const totalPages = Math.ceil(total / PAGE_SIZE)

  function buildUrl(params: Record<string, string>) {
    const p = new URLSearchParams({ status, search, page: "1", ...params })
    return `/admin/artikel?${p.toString()}`
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Artikel</h1>
        <Link
          href="/admin/artikel/baru"
          className="bg-[#2d6a4f] hover:bg-[#245a42] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition whitespace-nowrap"
        >
          + Tulis Baru
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        {/* Search */}
        <form action="/admin/artikel" className="flex-1 min-w-[180px] max-w-sm">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              name="search"
              defaultValue={search}
              placeholder="Cari judul artikel…"
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400"
            />
            <input type="hidden" name="status" value={status} />
          </div>
        </form>

        {/* Status filter */}
        <div className="flex gap-2">
          {[
            { label: "Semua", value: "" },
            { label: "Dipublikasikan", value: "published" },
            { label: "Draft", value: "draft" },
          ].map((f) => (
            <Link
              key={f.value}
              href={buildUrl({ status: f.value })}
              className={`text-sm px-3 py-2 rounded-xl font-medium transition ${
                status === f.value
                  ? "bg-[#2d6a4f] text-white"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              {f.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {articles.length === 0 ? (
          <div className="py-16 text-center text-sm text-gray-400">
            {search || status ? "Tidak ada artikel yang cocok." : "Belum ada artikel."}
          </div>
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
          <span>{total} artikel ditemukan</span>
          <div className="flex gap-2">
            {pageNum > 1 && (
              <Link href={buildUrl({ page: String(pageNum - 1) })}
                className="px-3 py-1.5 border border-gray-200 rounded-lg hover:border-gray-300 transition">
                ← Sebelumnya
              </Link>
            )}
            <span className="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg font-medium">
              {pageNum} / {totalPages}
            </span>
            {pageNum < totalPages && (
              <Link href={buildUrl({ page: String(pageNum + 1) })}
                className="px-3 py-1.5 border border-gray-200 rounded-lg hover:border-gray-300 transition">
                Berikutnya →
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
