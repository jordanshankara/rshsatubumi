import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function AdminDashboard() {
  const session = await getSession();

  const [totalArticles, publishedArticles, draftArticles, totalUsers, invoiceStats] = await Promise.all([
    prisma.article.count(),
    prisma.article.count({ where: { status: "PUBLISHED" } }),
    prisma.article.count({ where: { status: "DRAFT" } }),
    session?.role === "ADMIN" ? prisma.user.count() : Promise.resolve(null),
    session?.role === "ADMIN"
      ? prisma.invoice.aggregate({ _count: true, _sum: { totalAmount: true } })
      : Promise.resolve(null),
  ]);

  const recentArticles = await prisma.article.findMany({
    orderBy: { updatedAt: "desc" },
    take: 5,
    select: { id: true, title: true, status: true, updatedAt: true, slug: true },
  });

  const stats = [
    { label: "Total Artikel", value: totalArticles, href: "/admin/artikel" },
    { label: "Dipublikasikan", value: publishedArticles, href: "/admin/artikel?status=published" },
    { label: "Draft", value: draftArticles, href: "/admin/artikel?status=draft" },
    ...(totalUsers !== null ? [{ label: "Pengguna", value: totalUsers, href: "/admin/pengguna" }] : []),
  ];

  const invoiceCount = invoiceStats?._count ?? 0;
  const invoiceTotal = Number(invoiceStats?._sum?.totalAmount ?? 0);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Selamat datang kembali, {session?.name}.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-white rounded-xl border border-gray-200 px-5 py-4 hover:border-[#2d6a4f]/40 hover:shadow-sm transition"
          >
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* Invoice quick stats (admin only) */}
      {session?.role === "ADMIN" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <Link href="/admin/invoice"
            className="bg-white rounded-xl border border-gray-200 px-5 py-4 hover:border-green-600/40 hover:shadow-sm transition flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{invoiceCount}</p>
              <p className="text-sm text-gray-500">Total Invoice</p>
            </div>
          </Link>
          <Link href="/admin/invoice"
            className="bg-white rounded-xl border border-gray-200 px-5 py-4 hover:border-green-600/40 hover:shadow-sm transition flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900">
                {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(invoiceTotal)}
              </p>
              <p className="text-sm text-gray-500">Total Pendapatan</p>
            </div>
          </Link>
        </div>
      )}

      {/* Recent articles */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Artikel Terbaru</h2>
          <Link href="/admin/artikel/baru" className="text-sm font-medium text-[#2d6a4f] hover:underline">
            + Tulis baru
          </Link>
        </div>
        <ul className="divide-y divide-gray-100">
          {recentArticles.map((article) => (
            <li key={article.id} className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-3.5 hover:bg-gray-50 transition">
              <div className="min-w-0 flex-1">
                <Link href={`/admin/artikel/${article.id}/edit`} className="text-sm font-medium text-gray-800 hover:text-[#2d6a4f] truncate block">
                  {article.title}
                </Link>
                <p className="text-xs text-gray-400 mt-0.5">
                  {new Date(article.updatedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                </p>
              </div>
              <span className={`ml-4 flex-shrink-0 text-xs font-medium px-2.5 py-1 rounded-full ${
                article.status === "PUBLISHED"
                  ? "bg-green-50 text-green-700"
                  : "bg-yellow-50 text-yellow-700"
              }`}>
                {article.status === "PUBLISHED" ? "Dipublikasikan" : "Draft"}
              </span>
            </li>
          ))}
          {recentArticles.length === 0 && (
            <li className="px-6 py-8 text-center text-sm text-gray-400">Belum ada artikel.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
