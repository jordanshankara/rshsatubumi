"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { useToast } from "@/components/admin/Toast"
import ConfirmModal from "@/components/admin/ConfirmModal"

interface Period {
  id: number
  name: string
  startDate: string
  endDate: string
  price: number
  dpAmount: number
  quota: number
  isActive: boolean
  filled: number
  createdAt: string
}

const EMPTY_FORM = {
  name: "",
  startDate: "",
  endDate: "",
  price: "",
  dpAmount: "",
  quota: "20",
  isActive: true,
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
}
function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n)
}

export default function ProgramPeriodPage() {
  const { showToast } = useToast()
  const [periods, setPeriods] = useState<Period[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [deleteTarget, setDeleteTarget] = useState<Period | null>(null)

  const fetchPeriods = useCallback(async () => {
    const res = await fetch("/api/admin/program/7-hari")
    if (res.ok) setPeriods(await res.json())
    setLoading(false)
  }, [])

  useEffect(() => { fetchPeriods() }, [fetchPeriods])

  function startAdd() {
    setForm(EMPTY_FORM)
    setEditingId(null)
    setShowForm(true)
    setError("")
  }

  function startEdit(p: Period) {
    setForm({
      name: p.name,
      startDate: p.startDate.substring(0, 10),
      endDate: p.endDate.substring(0, 10),
      price: String(p.price),
      dpAmount: String(p.dpAmount),
      quota: String(p.quota),
      isActive: p.isActive,
    })
    setEditingId(p.id)
    setShowForm(true)
    setError("")
  }

  async function handleSave() {
    setError("")
    if (!form.name || !form.startDate || !form.endDate || !form.price || !form.dpAmount) {
      setError("Semua field wajib diisi.")
      return
    }
    setSaving(true)
    const url = editingId ? `/api/admin/program/7-hari/${editingId}` : "/api/admin/program/7-hari"
    const method = editingId ? "PUT" : "POST"
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        startDate: form.startDate,
        endDate: form.endDate,
        price: Number(form.price),
        dpAmount: Number(form.dpAmount),
        quota: Number(form.quota),
        isActive: form.isActive,
      }),
    })
    if (res.ok) {
      await fetchPeriods()
      setShowForm(false)
      setEditingId(null)
      showToast(editingId ? "Periode berhasil diperbarui." : "Periode berhasil ditambahkan.", "success")
    } else {
      const data = await res.json()
      setError(data.error ?? "Terjadi kesalahan.")
    }
    setSaving(false)
  }

  async function handleToggleActive(p: Period) {
    const res = await fetch(`/api/admin/program/7-hari/${p.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !p.isActive }),
    })
    if (res.ok) {
      showToast(p.isActive ? "Periode dinonaktifkan." : "Periode diaktifkan.", "success")
    }
    fetchPeriods()
  }

  async function handleDelete(p: Period) {
    setDeleteTarget(p)
  }

  async function confirmDelete() {
    if (!deleteTarget) return
    setDeleteTarget(null)
    const res = await fetch(`/api/admin/program/7-hari/${deleteTarget.id}`, { method: "DELETE" })
    if (res.ok) {
      const data = await res.json()
      showToast(data.deactivated ? "Periode dinonaktifkan (ada peserta terdaftar)." : "Periode berhasil dihapus.", "success")
    } else {
      showToast("Gagal menghapus periode.", "error")
    }
    fetchPeriods()
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Kelola Periode Program</h1>
          <p className="text-sm text-gray-500 mt-0.5">Program 7 Hari Menuju Sehat Raga &amp; Jiwa</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/registrasi"
            className="px-3 py-2 border border-gray-200 text-gray-600 text-sm rounded-lg hover:bg-gray-50 whitespace-nowrap">
            Lihat Peserta
          </Link>
          <button onClick={startAdd}
            className="px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 flex items-center gap-1.5 whitespace-nowrap">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Tambah Periode
          </button>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-base font-semibold text-gray-800 mb-5">
            {editingId ? "Edit Periode" : "Tambah Periode Baru"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs text-gray-500 mb-1">Nama Periode <span className="text-red-500">*</span></label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"
                placeholder="Contoh: Periode 1" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Tanggal Mulai <span className="text-red-500">*</span></label>
              <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Tanggal Selesai <span className="text-red-500">*</span></label>
              <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Biaya Program (Rp) <span className="text-red-500">*</span></label>
              <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"
                placeholder="7500000" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">DP (Rp) <span className="text-red-500">*</span></label>
              <input type="number" value={form.dpAmount} onChange={(e) => setForm({ ...form, dpAmount: e.target.value })}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"
                placeholder="3750000" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Kuota Peserta</label>
              <input type="number" value={form.quota} onChange={(e) => setForm({ ...form, quota: e.target.value })}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500" />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="isActive" checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                className="accent-green-600" />
              <label htmlFor="isActive" className="text-sm text-gray-700">Aktif (tampil di form pendaftaran)</label>
            </div>
          </div>

          {error && <p className="text-sm text-red-600 mt-3">{error}</p>}

          <div className="flex gap-3 mt-5">
            <button onClick={handleSave} disabled={saving}
              className="px-5 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 disabled:opacity-50">
              {saving ? "Menyimpan…" : editingId ? "Simpan Perubahan" : "Tambah Periode"}
            </button>
            <button onClick={() => setShowForm(false)}
              className="px-5 py-2 border border-gray-200 text-gray-600 text-sm rounded-lg hover:bg-gray-50">
              Batal
            </button>
          </div>
        </div>
      )}

      {/* List */}
      {loading ? (
        <p className="text-gray-400 text-sm">Memuat data…</p>
      ) : periods.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-xl p-12 text-center text-gray-400 text-sm">
          Belum ada periode. Klik &quot;Tambah Periode&quot; untuk mulai.
        </div>
      ) : (
        <div className="space-y-3">
          {periods.map((p) => (
            <div key={p.id}
              className={`bg-white border rounded-xl p-4 sm:p-5 shadow-sm ${p.isActive ? "border-gray-100" : "border-gray-100 opacity-60"}`}>
              {/* Top row: name + badge + actions */}
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2 flex-wrap min-w-0">
                  <h3 className="font-semibold text-gray-900">{p.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${
                    p.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                  }`}>
                    {p.isActive ? "Aktif" : "Nonaktif"}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button onClick={() => handleToggleActive(p)}
                    className="px-2.5 py-1.5 border border-gray-200 text-gray-600 text-xs rounded-lg hover:bg-gray-50 whitespace-nowrap">
                    {p.isActive ? "Nonaktifkan" : "Aktifkan"}
                  </button>
                  <button onClick={() => startEdit(p)}
                    className="px-2.5 py-1.5 border border-gray-200 text-gray-600 text-xs rounded-lg hover:bg-gray-50">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(p)}
                    className="px-2.5 py-1.5 border border-red-100 text-red-500 text-xs rounded-lg hover:bg-red-50">
                    Hapus
                  </button>
                </div>
              </div>
              {/* Details */}
              <p className="text-sm text-gray-500 mb-2">{formatDate(p.startDate)} – {formatDate(p.endDate)}</p>
              <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                <span>Biaya: <span className="text-gray-700 font-medium">{formatRupiah(p.price)}</span></span>
                <span>DP: <span className="text-gray-700 font-medium">{formatRupiah(p.dpAmount)}</span></span>
                <span>Peserta: <span className="text-gray-700 font-medium">{p.filled} / {p.quota}</span></span>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Hapus Periode"
        message={deleteTarget?.filled
          ? `Periode "${deleteTarget?.name}" memiliki ${deleteTarget?.filled} peserta terdaftar dan hanya akan dinonaktifkan, bukan dihapus.`
          : `Hapus periode "${deleteTarget?.name}"? Tindakan ini tidak dapat dibatalkan.`}
        confirmLabel={deleteTarget?.filled ? "Nonaktifkan" : "Ya, Hapus"}
        variant={deleteTarget?.filled ? "warning" : "danger"}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
