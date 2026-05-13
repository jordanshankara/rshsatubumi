"use client"

import Image from "next/image"
import { calcSubtotal, calcTotal, formatRupiah } from "@/lib/invoice"

export interface InvoicePreviewData {
  id: number
  invoiceNumber: string
  clientName: string
  invoiceDate: string
  paymentStatus: "LUNAS" | "BELUM_LUNAS" | "DIBATALKAN"
  notes?: string | null
  totalAmount: number
  filenameSuffix?: string
  author?: { name: string }
  paymentDetail?: {
    bankName: string
    accountNumber: string
    accountName: string
  } | null
  items: {
    id: number
    description: string
    quantity: number
    price: number
    discount: number
  }[]
}

interface Props {
  invoice: InvoicePreviewData
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export default function InvoicePreview({ invoice }: Props) {
  const total = calcTotal(invoice.items)
  const isLunas = invoice.paymentStatus === "LUNAS"
  const isDibatalkan = invoice.paymentStatus === "DIBATALKAN"

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden print:shadow-none print:border-0">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-600 px-8 py-6 flex items-start justify-between gap-4">
        <div>
          <div className="mb-2">
            <Image
              src="/assets/logo/logo-rec-white.png"
              alt="Rumah Sehat Holistik Satu Bumi"
              width={160}
              height={42}
              className="object-contain"
            />
          </div>
          <p className="text-green-200 text-xs mt-1">Jl. Bukit Pelangi KM 2, Gn. Geulis, Sukaraja, Bogor</p>
          <p className="text-green-200 text-xs">WA: 0816-677-225 • rshsatubumi@gmail.com</p>
        </div>
        <div className="text-right">
          <p className="text-green-200 text-xs uppercase tracking-widest mb-1">Invoice</p>
          <p className="text-white font-bold text-lg">{invoice.invoiceNumber}</p>
        </div>
      </div>

      <div className="px-8 py-6">
        {/* Info grid */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Tagihan Kepada</p>
            <p className="font-semibold text-gray-900">{invoice.clientName}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Tanggal Invoice</p>
            <p className="font-medium text-gray-700">{formatDate(invoice.invoiceDate)}</p>
          </div>
        </div>

        {/* Items table */}
        <table className="w-full text-sm mb-6">
          <thead>
            <tr className="border-b-2 border-gray-100">
              <th className="text-left py-2 text-xs text-gray-400 uppercase tracking-wider font-medium pb-3">#</th>
              <th className="text-left py-2 text-xs text-gray-400 uppercase tracking-wider font-medium pb-3">Deskripsi</th>
              <th className="text-center py-2 text-xs text-gray-400 uppercase tracking-wider font-medium pb-3">Qty</th>
              <th className="text-right py-2 text-xs text-gray-400 uppercase tracking-wider font-medium pb-3">Harga</th>
              <th className="text-center py-2 text-xs text-gray-400 uppercase tracking-wider font-medium pb-3">Diskon</th>
              <th className="text-right py-2 text-xs text-gray-400 uppercase tracking-wider font-medium pb-3">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, i) => {
              const sub = calcSubtotal(item.quantity, item.price, item.discount)
              return (
                <tr key={item.id} className="border-b border-gray-50">
                  <td className="py-3 text-gray-400">{i + 1}</td>
                  <td className="py-3 text-gray-800">{item.description}</td>
                  <td className="py-3 text-center text-gray-600">{item.quantity}</td>
                  <td className="py-3 text-right text-gray-600">{formatRupiah(item.price)}</td>
                  <td className="py-3 text-center text-gray-600">
                    {item.discount > 0 ? `${item.discount}%` : "—"}
                  </td>
                  <td className="py-3 text-right font-medium text-gray-800">{formatRupiah(sub)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>

        {/* Total + Status */}
        <div className="flex justify-end mb-6">
          <div className="bg-green-50 rounded-xl px-6 py-4 text-right min-w-[220px]">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Total Tagihan</p>
            <p className="text-2xl font-bold text-green-700 mb-3">{formatRupiah(total)}</p>
            {/* Status badge — besar, di bawah total */}
            <div className="flex justify-end">
              <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold ${
                isLunas      ? "bg-green-600 text-white" :
                isDibatalkan ? "bg-gray-400 text-white" :
                               "bg-amber-500 text-white"
              }`}>
                <span className="w-2 h-2 rounded-full bg-white/70" />
                {isLunas ? "LUNAS" : isDibatalkan ? "DIBATALKAN" : "BELUM LUNAS"}
              </span>
            </div>
          </div>
        </div>

        {/* Payment detail */}
        {invoice.paymentDetail && (
          <div className="border border-gray-100 rounded-xl px-4 py-3 mb-4 bg-gray-50">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Informasi Pembayaran</p>
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
              <div>
                <span className="text-gray-500">Bank: </span>
                <span className="font-medium text-gray-800">{invoice.paymentDetail.bankName}</span>
              </div>
              <div>
                <span className="text-gray-500">No. Rekening: </span>
                <span className="font-medium text-gray-800">{invoice.paymentDetail.accountNumber}</span>
              </div>
              <div>
                <span className="text-gray-500">Atas Nama: </span>
                <span className="font-medium text-gray-800">{invoice.paymentDetail.accountName}</span>
              </div>
            </div>
          </div>
        )}

        {/* Notes */}
        {invoice.notes && (
          <div className="border border-gray-100 rounded-xl px-4 py-3 bg-gray-50">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Catatan</p>
            <p className="text-sm text-gray-700 whitespace-pre-line">{invoice.notes}</p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-gray-100 text-xs text-gray-400 text-center">
          Terima kasih atas kepercayaan Anda • Rumah Sehat Holistik Satu Bumi
        </div>
      </div>
    </div>
  )
}
