"use client"

import { useState, useEffect } from "react"

export default function PengaturanPage() {
  const [emails, setEmails] = useState("")
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("/api/admin/pengaturan")
      .then((r) => r.json())
      .then((data) => {
        setEmails(data["notification_emails"] ?? "")
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  async function handleSave() {
    setError("")
    setSaving(true)
    setSaved(false)
    const res = await fetch("/api/admin/pengaturan", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notification_emails: emails }),
    })
    setSaving(false)
    if (res.ok) {
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } else {
      setError("Gagal menyimpan pengaturan.")
    }
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900">Pengaturan</h1>
        <p className="text-sm text-gray-500 mt-0.5">Konfigurasi sistem RSH Satu Bumi</p>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-1">Notifikasi Email</h2>
        <p className="text-xs text-gray-400 mb-5">
          Email yang menerima notifikasi setiap ada pendaftaran program baru. Pisahkan beberapa alamat dengan koma.
        </p>

        {loading ? (
          <p className="text-sm text-gray-400">Memuat…</p>
        ) : (
          <>
            <label className="block text-xs text-gray-500 mb-1.5 font-medium">
              Email Notifikasi Pendaftaran
            </label>
            <textarea
              value={emails}
              onChange={(e) => setEmails(e.target.value)}
              rows={3}
              placeholder="contoh@email.com, admin@rshsatubumi.id"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-500 resize-none"
            />
            <p className="text-xs text-gray-400 mt-1.5">
              Contoh: <span className="font-mono">jordanshankara@gmail.com, rshsatubumi@gmail.com</span>
            </p>

            {error && (
              <p className="text-sm text-red-600 mt-3">{error}</p>
            )}

            <div className="flex items-center gap-3 mt-5">
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-5 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
              >
                {saving ? "Menyimpan…" : "Simpan"}
              </button>
              {saved && (
                <span className="text-sm text-green-600 font-medium">✓ Tersimpan</span>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
