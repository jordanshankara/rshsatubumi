import { prisma } from "@/lib/db";
import Link from "next/link";
import UserActions from "@/components/admin/UserActions";

export default async function PenggunaPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      name: true,
      username: true,
      role: true,
      createdAt: true,
      _count: { select: { articles: true } },
    },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Pengguna</h1>
        <Link
          href="/admin/pengguna/baru"
          className="bg-[#2d6a4f] hover:bg-[#245a42] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition"
        >
          + Tambah Pengguna
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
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
      </div>
    </div>
  );
}
