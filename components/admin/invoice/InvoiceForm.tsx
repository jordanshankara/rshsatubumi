"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import InvoiceItemRow, { type ItemRowData } from "./InvoiceItemRow"
import { calcTotal, formatRupiah } from "@/lib/invoice"

interface PaymentDetail {
  id: number
  bankName: string
  accountNumber: string
  accountName: string
  isDefault: boolean
}

interface Product {
  id: number
  name: string
  price: number
}

interface Props {
  paymentDetails: PaymentDetail[]
  products: Product[]
  // Populated when editing an existing invoice
  initial?: {
    id: number
    invoiceNumber: string
    clientName: string
    invoiceDate: string
    paymentStatus: "LUNAS" | "BELUM_LUNAS"
    paymentDetailId: number | null
    notes: string | null
    items: ItemRowData[]
  }
}

let tempId = 0
function nextId() { return ++tempId }

function emptyItem(): ItemRowData {
  return { id: nextId(), description: "", quantity: 1, price: 0, discount: 0 }
}

export default function InvoiceForm({ paymentDetails, products, initial }: Props) {
  const router = useRouter()
  const isEdit = !!initial

  const [clientName, setClientName] = useState(initial?.clientName ?? "")
  const [invoiceDate, setInvoiceDate] = useState(
    initial?.invoiceDate ?? new Date().toISOString().split("T")[0]
  )
  const [paymentStatus, setPaymentStatus] = useState<"LUNAS" | "BELUM_LUNAS">(
    initial?.paymentStatus ?? "BELUM_LUNAS"
  )
  const [paymentDetailId, setPaymentDetailId] = useState<number | null>(
    initial?.paymentDetailId ??
    paymentDetails.find((p) => p.isDefault)?.id ??
    null
  )
  const [notes, setNotes] = useState(initial?.notes ?? "")
  const [items, setItems] = useState<ItemRowData[]>(
    initial?.items?.length ? initial.items : [emptyItem()]
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const handleItemChange = useCallback(
    (index: number, field: keyof ItemRowData, value: string | number) => {
      setItems((prev) => prev.map((it, i) => (i === index ? { ...it, [field]: value } : it)))
    },
    []
  )

  const handleRemoveItem = useCallback((index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const handleAddItem = () => setItems((prev) => [...prev, emptyItem()])

  const total = calcTotal(
    items.map((it) => ({
      description: it.description,
      quantity: it.quantity,
      price: it.price,
      discount: it.discount,
    }))
  )

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    const validItems = items.filter((it) => it.description.trim() !== "")
    if (!clientName.trim()) { setError("Nama klien wajib diisi."); return }
    if (validItems.length === 0) { setError("Tambahkan minimal satu item."); return }

    setSaving(true)
    try {
      const payload = {
        clientName: clientName.trim(),
        invoiceDate,
        paymentStatus,
        paymentDetailId,
        notes: notes.trim() || null,
        items: validItems.map(({ description, quantity, price, discount }) => ({
          description,
          quantity,
          price,
          discount,
        })),
      }

      const url = isEdit ? `/api/admin/invoice/${initial!.id}` : "/api/admin/invoice"
      const method = isEdit ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error ?? "Gagal menyimpan invoice")
      }

      const saved = await res.json()
      router.push(`/admin/invoice/${saved.id}`)
      router.refresh()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header info */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">Informasi Invoice</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Client Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Klien *</label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Masukkan nama klien..."
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400"
            />
          </div>

          {/* Invoice Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Invoice *</label>
            <input
              type="date"
              value={invoiceDate}
              onChange={(e) => setInvoiceDate(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400"
            />
          </div>

          {/* Payment Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status Pembayaran</label>
            <div className="flex gap-3">
              {(["BELUM_LUNAS", "LUNAS"] as const).map((s) => (
                <label key={s} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentStatus"
                    value={s}
                    checked={paymentStatus === s}
                    onChange={() => setPaymentStatus(s)}
                    className="accent-green-600"
                  />
                  <span className="text-sm text-gray-700">
                    {s === "LUNAS" ? "Lunas" : "Belum Lunas"}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Payment Detail */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rekening Pembayaran</label>
            <select
              value={paymentDetailId ?? ""}
              onChange={(e) => setPaymentDetailId(e.target.value ? parseInt(e.target.value, 10) : null)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 bg-white"
            >
              <option value="">— Tidak ada —</option>
              {paymentDetails.map((pd) => (
                <option key={pd.id} value={pd.id}>
                  {pd.bankName} — {pd.accountNumber} ({pd.accountName}){pd.isDefault ? " ✓" : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Notes */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Catatan (opsional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            placeholder="Catatan tambahan untuk klien..."
            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 resize-none"
          />
        </div>
      </div>

      {/* Items */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-800">Item Layanan</h2>
          <button
            type="button"
            onClick={handleAddItem}
            className="flex items-center gap-1.5 text-sm text-green-600 hover:text-green-700 font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Tambah Item
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
              <tr>
                <th className="py-2 px-3 text-left w-8">#</th>
                <th className="py-2 px-2 text-left">Deskripsi</th>
                <th className="py-2 px-2 text-center w-20">Qty</th>
                <th className="py-2 px-2 text-left w-36">Harga (Rp)</th>
                <th className="py-2 px-2 text-center w-20">Diskon</th>
                <th className="py-2 px-3 text-right w-36">Subtotal</th>
                <th className="py-2 px-2 w-10"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <InvoiceItemRow
                  key={item.id}
                  item={item}
                  index={i}
                  onChange={handleItemChange}
                  onRemove={handleRemoveItem}
                  products={products}
                />
              ))}
            </tbody>
          </table>
        </div>

        {/* Total */}
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end">
          <div className="text-right">
            <p className="text-xs text-gray-500 mb-0.5">Total</p>
            <p className="text-xl font-bold text-gray-900">{formatRupiah(total)}</p>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 justify-end">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-5 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:border-gray-300 transition"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 bg-green-600 text-white text-sm font-medium rounded-xl hover:bg-green-700 disabled:opacity-50 transition"
        >
          {saving ? "Menyimpan..." : isEdit ? "Perbarui Invoice" : "Buat Invoice"}
        </button>
      </div>
    </form>
  )
}
