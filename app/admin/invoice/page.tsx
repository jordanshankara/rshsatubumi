import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import InvoiceStatusBadge from "@/components/admin/invoice/InvoiceStatusBadge"
import { formatRupiah } from "@/lib/invoice"

interface Props {
  searchParams: Promise<{ search?: string; status?: string; page?: string }>
}

export const metadata = { title: "Invoice — Admin RSH" }

export default async function InvoicePage({ searchParams }: Props) {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") redirect("/admin")

  const { search = "", status = "", page = "1" } = await searchParams
  const pageNum = Math.max(1, parseInt(page, 10))
  const pageSize = 20

  const where: any = {}
  if (search) {
    where.OR = [
      { invoiceNumber: { contains: search } },
      { clientName: { contains: search } },
    ]
  }
  if (status === "LUNAS" || status === "BELUM_LUNAS" || status === "DIBATALKAN") {
    where.paymentStatus = status
  }

  const [invoices, total, lunasStat, belumLunasCount] = await Promise.all([
    prisma.invoice.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (pageNum - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        invoiceNumber: true,
        clientName: true,
        invoiceDate: true,
        paymentStatus: true,
        totalAmount: true,
        isSystemGenerated: true,
        createdAt: true,
      },
    }),
    prisma.invoice.count({ where }),
    prisma.invoice.aggregate({
      where: { paymentStatus: "LUNAS" },
      _sum: { totalAmount: true },
      _count: true,
    }),
    prisma.invoice.count({ where: { paymentStatus: "BELUM_LUNAS" } }), // DIBATALKAN sengaja diexclude
  ])

  const totalPages = Math.ceil(total / pageSize)
  const totalInvoiceCount = await prisma.invoice.count()

  function buildUrl(params: Record<string, string>) {
    const p = new URLSearchParams({ search, status, page: "1", ...params })
    return `/admin/invoice?${p.toString()}`
  }

  return (
    <div>
      {/* Title row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Invoice</h1>
          <p className="text-sm text-gray-500 mt-0.5">Kelola tagihan klien Rumah Sehat Holistik</p>
        </div>
        <Link
          href="/admin/invoice/baru"
          className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition whitespace-nowrap"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Buat Invoice
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4">
          <p className="text-xs text-gray-500 mb-1">Total Invoice</p>
          <p className="text-2xl font-bold text-gray-900">{totalInvoiceCount}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4">
          <p className="text-xs text-gray-500 mb-1">Total Pendapatan</p>
          <p className="text-lg font-bold text-green-700">{formatRupiah(Number(lunasStat._sum.totalAmount ?? 0))}</p>
          <p className="text-xs text-gray-400">{lunasStat._count} invoice lunas</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4">
          <p className="text-xs text-gray-500 mb-1">Belum Lunas</p>
          <p className="text-2xl font-bold text-amber-600">{belumLunasCount}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        {/* Search */}
        <form action="/admin/invoice" className="flex-1 min-w-[200px] max-w-sm">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              name="search"
              defaultValue={search}
              placeholder="Cari nomor / nama klien..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400"
            />
            <input type="hidden" name="status" value={status} />
          </div>
        </form>

        {/* Status filter */}
        <div className="flex gap-2">
          {[
            { label: "Semua", value: "" },
            { label: "Belum Lunas", value: "BELUM_LUNAS" },
            { label: "Lunas", value: "LUNAS" },
            { label: "Dibatalkan", value: "DIBATALKAN" },
          ].map((f) => (
            <Link
              key={f.value}
              href={buildUrl({ status: f.value })}
              className={`text-sm px-3 py-2 rounded-xl font-medium transition ${
                status === f.value
                  ? "bg-green-700 text-white"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              {f.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {invoices.length === 0 ? (
          <div className="text-center py-16">
            <svg className="w-12 h-12 text-gray-200 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-400 text-sm">
              {search || status ? "Tidak ada invoice yang cocok" : "Belum ada invoice"}
            </p>
            {!search && !status && (
              <Link href="/admin/invoice/baru" className="mt-3 inline-block text-sm text-green-600 hover:text-green-700 font-medium">
                Buat invoice pertama →
              </Link>
            )}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">No. Invoice</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Klien</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Tanggal</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                <th className="text-center py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="py-3 px-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-3 px-4">
                    <span className="font-mono text-xs text-gray-600">{inv.invoiceNumber}</span>
                    {inv.isSystemGenerated && (
                      <span className="ml-2 inline-block text-[10px] font-medium bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                        Registrasi 7H
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-medium text-gray-900">{inv.clientName}</td>
                  <td className="py-3 px-4 text-gray-500 hidden sm:table-cell">
                    {new Date(inv.invoiceDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                  </td>
                  <td className="py-3 px-4 text-right font-medium text-gray-800">
                    {formatRupiah(Number(inv.totalAmount))}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <InvoiceStatusBadge status={inv.paymentStatus} size="sm" />
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Link
                      href={`/admin/invoice/${inv.id}`}
                      className="text-sm text-green-600 hover:text-green-700 font-medium"
                    >
                      Detail →
                    </Link>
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
          <span>{total} invoice ditemukan</span>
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
  )
}
