"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import ConfirmModal from "@/components/admin/ConfirmModal"

interface PaymentDetail {
  id: number
  bankName: string
  accountNumber: string
  accountName: string
  isDefault: boolean
}

interface Props {
  initialData: PaymentDetail[]
}

const emptyForm = { bankName: "", accountNumber: "", accountName: "", isDefault: false }

export default function PaymentDetailManager({ initialData }: Props) {
  const router = useRouter()
  const [items, setItems] = useState<PaymentDetail[]>(initialData)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<PaymentDetail | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<PaymentDetail | null>(null)
  const [error, setError] = useState("")

  function openAdd() {
    setEditing(null)
    setForm(emptyForm)
    setError("")
    setFormOpen(true)
  }

  function openEdit(item: PaymentDetail) {
    setEditing(item)
    setForm({
      bankName: item.bankName,
      accountNumber: item.accountNumber,
      accountName: item.accountName,
      isDefault: item.isDefault,
    })
    setError("")
    setFormOpen(true)
  }

  async function handleSave() {
    if (!form.bankName || !form.accountNumber || !form.accountName) {
      setError("Semua field wajib diisi.")
      return
    }
    setSaving(true)
    setError("")
    try {
      const url = editing ? `/api/admin/payment-detail/${editing.id}` : "/api/admin/payment-detail"
      const method = editing ? "PUT" : "POST"
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error ?? "Gagal menyimpan")
      }
      setFormOpen(false)
      router.refresh()
      // Optimistic update
      const saved = await res.clone().json().catch(() => null)
      if (saved) {
        if (editing) {
          setItems((prev) => prev.map((it) => (it.id === saved.id ? saved : form.isDefault ? { ...it, isDefault: false } : it)))
        } else {
          setItems((prev) => [...(form.isDefault ? prev.map((it) => ({ ...it, isDefault: false })) : prev), saved])
        }
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      const res = await fetch(`/api/admin/payment-detail/${deleteTarget.id}`, { method: "DELETE" })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error ?? "Gagal menghapus")
      }
      setItems((prev) => prev.filter((it) => it.id !== deleteTarget.id))
      setDeleteTarget(null)
      router.refresh()
    } catch (err: any) {
      alert(err.message)
      setDeleteTarget(null)
    }
  }

  return (
    <div className="space-y-4">
      {/* Add button */}
      <div className="flex justify-end">
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Rekening
        </button>
      </div>

      {/* List */}
      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm text-center py-12">
          <p className="text-gray-400 text-sm">Belum ada rekening. Tambahkan sekarang.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4 flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-semibold text-gray-900">{item.bankName}</span>
                  {item.isDefault && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Default</span>
                  )}
                </div>
                <p className="text-sm text-gray-600">{item.accountNumber} · {item.accountName}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(item)}
                  className="text-sm text-gray-500 hover:text-gray-700 px-3 py-1.5 border border-gray-200 rounded-lg transition">
                  Edit
                </button>
                <button onClick={() => setDeleteTarget(item)}
                  className="text-sm text-red-500 hover:text-red-600 px-3 py-1.5 border border-red-200 rounded-lg transition">
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Form modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setFormOpen(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4">
              {editing ? "Edit Rekening" : "Tambah Rekening"}
            </h3>
            <div className="space-y-3">
              {[
                { label: "Nama Bank", key: "bankName", placeholder: "Contoh: BCA, BRI, Mandiri" },
                { label: "Nomor Rekening", key: "accountNumber", placeholder: "Contoh: 5050096370" },
                { label: "Atas Nama", key: "accountName", placeholder: "Nama pemilik rekening" },
              ].map(({ label, key, placeholder }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                  <input
                    type="text"
                    value={(form as any)[key]}
                    onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400"
                  />
                </div>
              ))}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isDefault}
                  onChange={(e) => setForm((prev) => ({ ...prev, isDefault: e.target.checked }))}
                  className="accent-green-600"
                />
                <span className="text-sm text-gray-700">Jadikan rekening default</span>
              </label>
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
        title="Hapus Rekening"
        message={`Rekening ${deleteTarget?.bankName} (${deleteTarget?.accountNumber}) akan dihapus.`}
        confirmLabel="Ya, Hapus"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
