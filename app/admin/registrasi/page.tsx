import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/db"
import Link from "next/link"

function statusLabel(s: string) {
  if (s === "CONFIRMED") return { label: "Terkonfirmasi", cls: "bg-green-100 text-green-700" }
  if (s === "CANCELLED") return { label: "Dibatalkan", cls: "bg-red-100 text-red-600" }
  return { label: "Menunggu Bayar", cls: "bg-amber-100 text-amber-700" }
}

function formatDate(d: Date | string) {
  return new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })
}

interface Props {
  searchParams: Promise<{ status?: string; periodId?: string; search?: string }>
}

export default async function RegistrasiPage({ searchParams }: Props) {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") redirect("/admin")

  const { status, periodId, search } = await searchParams

  const [registrations, periods] = await Promise.all([
    prisma.registration.findMany({
      where: {
        ...(status ? { status: status as "PENDING_PAYMENT" | "CONFIRMED" | "CANCELLED" } : {}),
        ...(periodId ? { programPeriodId: Number(periodId) } : {}),
        ...(search
          ? { OR: [{ fullName: { contains: search } }, { whatsapp: { contains: search } }, { registrationCode: { contains: search } }] }
          : {}),
      },
      include: { programPeriod: { select: { name: true } } },
      orderBy: { submittedAt: "desc" },
    }),
    prisma.programPeriod.findMany({ orderBy: { startDate: "asc" } }),
  ])

  const counts = {
    all: await prisma.registration.count(),
    pending: await prisma.registration.count({ where: { status: "PENDING_PAYMENT" } }),
    confirmed: await prisma.registration.count({ where: { status: "CONFIRMED" } }),
    cancelled: await prisma.registration.count({ where: { status: "CANCELLED" } }),
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Registrasi Peserta</h1>
          <p className="text-sm text-gray-500 mt-0.5">Program 7 Hari Menuju Sehat Raga &amp; Jiwa</p>
        </div>
        <Link href="/admin/program/7-hari"
          className="text-sm text-green-700 hover:underline flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Kelola Periode
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Total", value: counts.all, color: "text-gray-700" },
          { label: "Menunggu", value: counts.pending, color: "text-amber-600" },
          { label: "Terkonfirmasi", value: counts.confirmed, color: "text-green-600" },
          { label: "Dibatalkan", value: counts.cancelled, color: "text-red-500" },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-100 rounded-xl p-4 text-center shadow-sm">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <form method="GET" className="flex flex-wrap gap-3 mb-5">
        <input name="search" defaultValue={search} placeholder="Cari nama / WA / kode…"
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm flex-1 min-w-[180px] focus:outline-none focus:border-green-500" />
        <select name="status" defaultValue={status ?? ""}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500">
          <option value="">Semua Status</option>
          <option value="PENDING_PAYMENT">Menunggu Bayar</option>
          <option value="CONFIRMED">Terkonfirmasi</option>
          <option value="CANCELLED">Dibatalkan</option>
        </select>
        <select name="periodId" defaultValue={periodId ?? ""}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500">
          <option value="">Semua Periode</option>
          {periods.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        <button type="submit"
          className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700">
          Filter
        </button>
        <Link href="/admin/registrasi" className="px-4 py-2 border border-gray-200 text-gray-600 text-sm rounded-lg hover:bg-gray-50">
          Reset
        </Link>
      </form>

      {/* Table */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
        {registrations.length === 0 ? (
          <div className="py-16 text-center text-gray-400 text-sm">Tidak ada data pendaftar.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Nama</th>
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden sm:table-cell">Kode</th>
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden md:table-cell">WhatsApp</th>
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden lg:table-cell">Periode</th>
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden md:table-cell">Tanggal</th>
                <th className="px-3 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {registrations.map((r) => {
                const { label, cls } = statusLabel(r.status)
                return (
                  <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-3 py-3">
                      <p className="font-medium text-gray-900 text-sm">{r.fullName}</p>
                      <p className="text-xs text-gray-400 mt-0.5 sm:hidden font-mono">{r.registrationCode}</p>
                    </td>
                    <td className="px-3 py-3 font-mono text-xs text-green-700 font-semibold hidden sm:table-cell">{r.registrationCode}</td>
                    <td className="px-3 py-3 text-gray-500 text-sm hidden md:table-cell">{r.whatsapp}</td>
                    <td className="px-3 py-3 text-gray-500 text-xs hidden lg:table-cell">{r.programPeriod.name}</td>
                    <td className="px-3 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${cls}`}>{label}</span>
                    </td>
                    <td className="px-3 py-3 text-gray-400 text-xs hidden md:table-cell">{formatDate(r.submittedAt)}</td>
                    <td className="px-3 py-3">
                      <Link href={`/admin/registrasi/${r.id}`}
                        className="text-green-600 hover:text-green-800 text-xs font-medium whitespace-nowrap">
                        Detail →
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
