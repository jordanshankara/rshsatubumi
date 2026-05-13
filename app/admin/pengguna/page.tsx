import { prisma } from "@/lib/db";
import Link from "next/link";
import UserActions from "@/components/admin/UserActions";

interface Props {
  searchParams: Promise<{ search?: string; page?: string }>;
}

const PAGE_SIZE = 20

export default async function PenggunaPage({ searchParams }: Props) {
  const { search = "", page = "1" } = await searchParams;
  const pageNum = Math.max(1, parseInt(page, 10))

  const where: any = {}
  if (search) {
    where.OR = [
      { name: { contains: search } },
      { username: { contains: search } },
    ]
  }

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy: { createdAt: "asc" },
      skip: (pageNum - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      select: {
        id: true,
        name: true,
        username: true,
        role: true,
        createdAt: true,
        _count: { select: { articles: true } },
      },
    }),
    prisma.user.count({ where }),
  ])

  const totalPages = Math.ceil(total / PAGE_SIZE)

  function buildUrl(params: Record<string, string>) {
    const p = new URLSearchParams({ search, page: "1", ...params })
    return `/admin/pengguna?${p.toString()}`
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Pengguna</h1>
        <Link
          href="/admin/pengguna/baru"
          className="bg-[#2d6a4f] hover:bg-[#245a42] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition whitespace-nowrap"
        >
          + Tambah Pengguna
        </Link>
      </div>

      {/* Search */}
      <div className="mb-4">
        <form action="/admin/pengguna" className="max-w-sm">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              name="search"
              defaultValue={search}
              placeholder="Cari nama / username…"
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400"
            />
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {users.length === 0 ? (
          <div className="py-16 text-center text-sm text-gray-400">
            {search ? "Tidak ada pengguna yang cocok." : "Belum ada pengguna."}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 font-medium text-gray-500">Nama</th>
                <th className="text-left px-6 py-3 font-medium text-gray-500">Username</th>
                <th className="text-left px-6 py-3 font-medium text-gray-500 hidden md:table-cell">Role</th>
                <th className="text-left px-6 py-3 font-medium text-gray-500 hidden lg:table-cell">Artikel</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-medium text-gray-800">{user.name}</td>
                  <td className="px-6 py-4 text-gray-500">@{user.username}</td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <span className={`inline-flex text-xs font-medium px-2.5 py-1 rounded-full ${
                      user.role === "ADMIN"
                        ? "bg-[#2d6a4f]/10 text-[#2d6a4f]"
                        : "bg-gray-100 text-gray-600"
                    }`}>
                      {user.role === "ADMIN" ? "Administrator" : "Editor"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 hidden lg:table-cell">{user._count.articles}</td>
                  <td className="px-6 py-4 text-right">
                    <UserActions id={user.id} />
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
          <span>{total} pengguna ditemukan</span>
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
