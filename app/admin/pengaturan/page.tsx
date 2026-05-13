"use client"

import { useState, useEffect } from "react"
import { useToast } from "@/components/admin/Toast"

interface Settings {
  notification_emails: string
  whatsapp_cs: string
  bank_name: string
  bank_account_number: string
  bank_account_name: string
}

const DEFAULT_SETTINGS: Settings = {
  notification_emails: "",
  whatsapp_cs: "",
  bank_name: "",
  bank_account_number: "",
  bank_account_name: "",
}

export default function PengaturanPage() {
  const { showToast } = useToast()
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch("/api/admin/pengaturan")
      .then((r) => r.json())
      .then((data) => {
        setSettings({
          notification_emails: data["notification_emails"] ?? "",
          whatsapp_cs: data["whatsapp_cs"] ?? "",
          bank_name: data["bank_name"] ?? "",
          bank_account_number: data["bank_account_number"] ?? "",
          bank_account_name: data["bank_account_name"] ?? "",
        })
        setLoading(false)
      })
      .catch(() => {
        showToast("Gagal memuat pengaturan.", "error")
        setLoading(false)
      })
  }, [])

  function set(key: keyof Settings, value: string) {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  async function handleSave() {
    setSaving(true)
    const res = await fetch("/api/admin/pengaturan", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    })
    setSaving(false)
    if (res.ok) {
      showToast("Pengaturan berhasil disimpan.", "success")
    } else {
      const data = await res.json().catch(() => ({}))
      showToast(data.error ?? "Gagal menyimpan pengaturan.", "error")
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900">Pengaturan</h1>
        <p className="text-sm text-gray-500 mt-0.5">Konfigurasi sistem RSH Satu Bumi</p>
      </div>

      {loading ? (
        <p className="text-sm text-gray-400">Memuat…</p>
      ) : (
        <div className="space-y-5">
          {/* Notifikasi */}
          <Section title="📧 Notifikasi Email">
            <Field
              label="Email Notifikasi Pendaftaran"
              hint="Pisahkan beberapa alamat dengan koma."
            >
              <textarea
                value={settings.notification_emails}
                onChange={(e) => set("notification_emails", e.target.value)}
                rows={3}
                placeholder="contoh@email.com, admin@rshsatubumi.id"
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-500 resize-none"
              />
            </Field>
          </Section>

          {/* WhatsApp CS */}
          <Section title="📱 WhatsApp CS">
            <Field
              label="Nomor WhatsApp CS"
              hint="Format internasional tanpa + atau spasi. Contoh: 62816677225"
            >
              <input
                type="text"
                value={settings.whatsapp_cs}
                onChange={(e) => set("whatsapp_cs", e.target.value)}
                placeholder="62816677225"
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-500"
              />
            </Field>
          </Section>

          {/* Rekening Bank */}
          <Section title="🏦 Informasi Rekening Bank">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Field label="Nama Bank">
                <input
                  type="text"
                  value={settings.bank_name}
                  onChange={(e) => set("bank_name", e.target.value)}
                  placeholder="BCA"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-500"
                />
              </Field>
              <Field label="Nomor Rekening" className="sm:col-span-2">
                <input
                  type="text"
                  value={settings.bank_account_number}
                  onChange={(e) => set("bank_account_number", e.target.value)}
                  placeholder="5050096370"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-500"
                />
              </Field>
            </div>
            <Field label="Atas Nama" hint="Nama pemilik rekening persis seperti di buku tabungan.">
              <input
                type="text"
                value={settings.bank_account_name}
                onChange={(e) => set("bank_account_name", e.target.value)}
                placeholder="SITI ROHMAH"
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-500"
              />
            </Field>
          </Section>

          <button
            onClick={handleSave}
            disabled={saving}
            className="px-6 py-2.5 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
          >
            {saving ? "Menyimpan…" : "Simpan Semua"}
          </button>
        </div>
      )}
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
      <h2 className="text-sm font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">{title}</h2>
      <div className="space-y-4">{children}</div>
    </div>
  )
}

function Field({
  label,
  hint,
  children,
  className = "",
}: {
  label: string
  hint?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <label className="block text-xs font-medium text-gray-600 mb-1.5">{label}</label>
      {children}
      {hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
    </div>
  )
}
