"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { formatRupiah } from "@/lib/invoice"
import ConfirmModal from "@/components/admin/ConfirmModal"

interface Product {
  id: number
  name: string
  description: string | null
  price: number
  category: string | null
  isActive: boolean
}

interface Props {
  initialData: Product[]
}

const emptyForm = { name: "", description: "", price: 0, category: "", isActive: true }

export default function InvoiceProductManager({ initialData }: Props) {
  const router = useRouter()
  const [items, setItems] = useState<Product[]>(initialData)
  const [showInactive, setShowInactive] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null)
  const [error, setError] = useState("")

  const visible = items.filter((it) => showInactive || it.isActive)

  function openAdd() {
    setEditing(null)
    setForm(emptyForm)
    setError("")
    setFormOpen(true)
  }

  function openEdit(item: Product) {
    setEditing(item)
    setForm({
      name: item.name,
      description: item.description ?? "",
      price: item.price,
      category: item.category ?? "",
      isActive: item.isActive,
    })
    setError("")
    setFormOpen(true)
  }

  async function handleSave() {
    if (!form.name || form.price == null) {
      setError("Nama dan harga wajib diisi.")
      return
    }
    setSaving(true)
    setError("")
    try {
      const url = editing ? `/api/admin/invoice-product/${editing.id}` : "/api/admin/invoice-product"
      const method = editing ? "PUT" : "POST"
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          description: form.description || null,
          price: form.price,
          category: form.category || null,
          isActive: form.isActive,
        }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error ?? "Gagal menyimpan")
      }
      const saved = await res.json()
      if (editing) {
        setItems((prev) => prev.map((it) => (it.id === saved.id ? saved : it)))
      } else {
        setItems((prev) => [...prev, saved])
      }
      setFormOpen(false)
      router.refresh()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleSoftDelete() {
    if (!deleteTarget) return
    try {
      const res = await fetch(`/api/admin/invoice-product/${deleteTarget.id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Gagal menonaktifkan")
      setItems((prev) => prev.map((it) => (it.id === deleteTarget.id ? { ...it, isActive: false } : it)))
      setDeleteTarget(null)
      router.refresh()
    } catch (err: any) {
      alert(err.message)
      setDeleteTarget(null)
    }
  }

  // Group by category
  const categories = [...new Set(visible.map((p) => p.category ?? "Lainnya"))].sort()

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600">
          <input
            type="checkbox"
            checked={showInactive}
            onChange={(e) => setShowInactive(e.target.checked)}
            className="accent-green-600"
          />
          Tampilkan produk nonaktif
        </label>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Produk
        </button>
      </div>

      {visible.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm text-center py-12">
          <p className="text-gray-400 text-sm">Belum ada produk/layanan.</p>
        </div>
      ) : (
        categories.map((cat) => (
          <div key={cat} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-3 bg-gray-50 border-b border-gray-100">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{cat}</span>
            </div>
            <table className="w-full text-sm">
              <tbody className="divide-y divide-gray-50">
                {visible.filter((p) => (p.category ?? "Lainnya") === cat).map((p) => (
                  <tr key={p.id} className={`hover:bg-gray-50/50 ${!p.isActive ? "opacity-50" : ""}`}>
                    <td className="py-3 px-5">
                      <p className="font-medium text-gray-900">{p.name}</p>
                      {p.description && <p className="text-xs text-gray-400 mt-0.5">{p.description}</p>}
                    </td>
                    <td className="py-3 px-5 text-right font-medium text-gray-700 w-36">
                      {formatRupiah(p.price)}
                    </td>
                    <td className="py-3 px-5 w-28">
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => openEdit(p)}
                          className="text-xs text-gray-500 hover:text-gray-700 px-2.5 py-1 border border-gray-200 rounded-lg transition">
                          Edit
                        </button>
                        {p.isActive && (
                          <button onClick={() => setDeleteTarget(p)}
                            className="text-xs text-red-400 hover:text-red-600 px-2.5 py-1 border border-red-200 rounded-lg transition">
                            Nonaktif
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))
      )}

      {/* Form modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setFormOpen(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4">
              {editing ? "Edit Produk" : "Tambah Produk"}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Produk *</label>
                <input type="text" value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Nama layanan..."
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
                <textarea value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  rows={2}
                  placeholder="Deskripsi singkat..."
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Harga (Rp) *</label>
                  <input type="number" min={0} step={1000} value={form.price}
                    onChange={(e) => setForm((p) => ({ ...p, price: parseFloat(e.target.value) || 0 }))}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                  <input type="text" value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    placeholder="Konsultasi, Terapi..."
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400" />
                </div>
              </div>
              {editing && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.isActive}
                    onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
                    className="accent-green-600" />
                  <span className="text-sm text-gray-700">Produk aktif</span>
                </label>
              )}
            </div>
            {error && <p className="text-sm text-red-600 mt-3">{error}</p>}
            <div className="flex gap-3 mt-5">
              <button onClick={() => setFormOpen(false)}
                className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:border-gray-300 transition">
                Batal
              </button>
              <button onClick={handleSave} disabled={saving}
                className="flex-1 px-4 py-2.5 bg-green-700 text-white text-sm font-medium rounded-xl hover:bg-green-800 disabled:opacity-50 transition">
                {saving ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Nonaktifkan Produk"
        message={`Produk "${deleteTarget?.name}" akan dinonaktifkan dan tidak muncul di daftar pilihan invoice.`}
        confirmLabel="Ya, Nonaktifkan"
        variant="warning"
        onConfirm={handleSoftDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
