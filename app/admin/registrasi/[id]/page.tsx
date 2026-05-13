"use client"

import { useState, useEffect, useCallback } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { useToast } from "@/components/admin/Toast"
import dynamic from "next/dynamic"
import InvoicePreview from "@/components/admin/invoice/InvoicePreview"
import { buildRegistrationInvoice } from "@/lib/registrationInvoice"

const InvoicePDFButton = dynamic(() => import("@/components/admin/invoice/InvoicePDFButton"), { ssr: false })

interface Registration {
  id: number
  registrationCode: string
  fullName: string
  birthDate: string
  occupation: string
  whatsapp: string
  address: string
  heightWeight: string
  bmi: number | null
  programPeriodId: number
  programPeriod: { name: string; startDate: string; endDate: string; price: number; dpAmount: number }
  healthComplaints: string[]
  clinicalDetails: string
  emotionState: string
  foodAllergies: string
  treatmentHistory: string
  currentMeds: string
  confidenceLevel: number
  status: "PENDING_PAYMENT" | "CONFIRMED" | "FULLY_PAID" | "CANCELLED"
  paymentNote: string | null
  emailSent: boolean
  submittedAt: string
  confirmedAt: string | null
}

interface SiteSettings {
  bank_name: string
  bank_account_number: string
  bank_account_name: string
}

interface PeriodWithFilled {
  id: number
  name: string
  startDate: string
  endDate: string
  quota: number
  isActive: boolean
  filled: number
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
}
function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n)
}

function getBmiCategory(bmi: number): { label: string; cls: string } {
  if (bmi < 18.5) return { label: "Kurang berat badan", cls: "bg-blue-100 text-blue-700" }
  if (bmi < 25)   return { label: "Normal / ideal",        cls: "bg-green-100 text-green-700" }
  if (bmi < 30)   return { label: "Kelebihan berat badan", cls: "bg-amber-100 text-amber-700" }
  return           { label: "Obesitas",                    cls: "bg-red-100 text-red-600" }
}

const STATUS_OPTIONS = [
  { value: "PENDING_PAYMENT", label: "Menunggu DP",     cls: "bg-amber-100 text-amber-700" },
  { value: "CONFIRMED",       label: "DP Dikonfirmasi", cls: "bg-blue-100 text-blue-700" },
  { value: "FULLY_PAID",      label: "Lunas",           cls: "bg-green-100 text-green-700" },
  { value: "CANCELLED",       label: "Dibatalkan",      cls: "bg-red-100 text-red-600" },
]

export default function RegistrasiDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { showToast } = useToast()
  const [data, setData] = useState<Registration | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState<string>("")
  const [paymentNote, setPaymentNote] = useState("")
  const [siteSettings, setSiteSettings] = useState<SiteSettings>({
    bank_name: "BCA",
    bank_account_number: "",
    bank_account_name: "",
  })
  const [showInvoice, setShowInvoice] = useState(false)
  const [showReschedule, setShowReschedule] = useState(false)
  const [periods, setPeriods] = useState<PeriodWithFilled[]>([])
  const [loadingPeriods, setLoadingPeriods] = useState(false)
  const [selectedPeriodId, setSelectedPeriodId] = useState<number | null>(null)
  const [rescheduling, setRescheduling] = useState(false)

  const fetchData = useCallback(async () => {
    const [regRes, settingsRes] = await Promise.all([
      fetch(`/api/admin/registrasi/${params.id}`),
      fetch("/api/settings"),
    ])
    if (!regRes.ok) { router.push("/admin/registrasi"); return }
    const json = await regRes.json()
    setData(json)
    setStatus(json.status)
    setPaymentNote(json.paymentNote ?? "")
    if (settingsRes.ok) {
      const s = await settingsRes.json()
      setSiteSettings((prev) => ({
        bank_name: s.bank_name || prev.bank_name,
        bank_account_number: s.bank_account_number || prev.bank_account_number,
        bank_account_name: s.bank_account_name || prev.bank_account_name,
      }))
    }
    setLoading(false)
  }, [params.id, router])

  useEffect(() => { fetchData() }, [fetchData])

  async function handleOpenReschedule() {
    setShowReschedule(true)
    setLoadingPeriods(true)
    setSelectedPeriodId(null)
    const res = await fetch("/api/admin/program/7-hari")
    if (res.ok) {
      const all: PeriodWithFilled[] = await res.json()
      setPeriods(all.filter((p) => p.isActive && p.filled < p.quota && p.id !== data?.programPeriodId))
    }
    setLoadingPeriods(false)
  }

  async function handleConfirmReschedule() {
    if (!selectedPeriodId) return
    setRescheduling(true)
    const res = await fetch(`/api/admin/registrasi/${params.id}/reschedule`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ periodId: selectedPeriodId }),
    })
    if (res.ok) {
      showToast("Jadwal berhasil diubah.", "success")
      setShowReschedule(false)
      setSelectedPeriodId(null)
      setLoading(true)
      await fetchData()
    } else {
      const d = await res.json().catch(() => ({}))
      showToast(d.error ?? "Gagal mengubah jadwal.", "error")
    }
    setRescheduling(false)
  }

  async function handleSave() {
    setSaving(true)
    const res = await fetch(`/api/admin/registrasi/${params.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, paymentNote }),
    })
    if (res.ok) {
      const updated = await res.json()
      setData(updated)
      showToast("Perubahan berhasil disimpan.", "success")
    } else {
      const d = await res.json().catch(() => ({}))
      showToast(d.error ?? "Gagal menyimpan perubahan.", "error")
    }
    setSaving(false)
  }

  if (loading) {
    return <div className="p-8 text-gray-400 text-sm">Memuat data…</div>
  }
  if (!data) return null

  const statusInfo = STATUS_OPTIONS.find((s) => s.value === data.status) ?? STATUS_OPTIONS[0]

  const invoiceData = buildRegistrationInvoice(
    {
      id: data.id,
      registrationCode: data.registrationCode,
      fullName: data.fullName,
      submittedAt: data.submittedAt,
      status: data.status,
    },
    {
      name: data.programPeriod.name,
      startDate: data.programPeriod.startDate,
      endDate: data.programPeriod.endDate,
      price: data.programPeriod.price,
      dpAmount: data.programPeriod.dpAmount,
    },
    siteSettings
  )

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back */}
      <Link href="/admin/registrasi" className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 mb-5">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Kembali ke Daftar
      </Link>

      {/* Header */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 mb-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs text-gray-400 font-mono mb-1">{data.registrationCode}</p>
            <h1 className="text-xl font-bold text-gray-900">{data.fullName}</h1>
            <p className="text-sm text-gray-500 mt-0.5">{data.programPeriod.name} · {formatDate(data.programPeriod.startDate)} – {formatDate(data.programPeriod.endDate)}</p>
          </div>
          <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${statusInfo.cls}`}>
            {statusInfo.label}
          </span>
        </div>
        <div className="flex flex-wrap gap-4 mt-4 text-xs text-gray-400">
          <span>Daftar: {new Date(data.submittedAt).toLocaleString("id-ID")}</span>
          {data.confirmedAt && <span>Konfirmasi: {new Date(data.confirmedAt).toLocaleString("id-ID")}</span>}
          <span>Email: {data.emailSent ? "✓ Terkirim" : "✗ Gagal"}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left — detail data */}
        <div className="lg:col-span-2 space-y-4">
          <Section title="👤 Data Pribadi">
            <Row label="Tanggal Lahir" value={formatDate(data.birthDate)} />
            <Row label="Pekerjaan" value={data.occupation} />
            <Row label="WhatsApp" value={data.whatsapp} />
            <Row label="Alamat" value={data.address} />
            <div className="flex gap-3 text-sm">
              <span className="text-gray-400 w-36 flex-shrink-0">Tinggi / Berat</span>
              <span className="text-gray-800 flex-1 flex flex-wrap items-center gap-2">
                {data.heightWeight}
                {data.bmi != null && (() => {
                  const cat = getBmiCategory(data.bmi)
                  return (
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${cat.cls}`}>
                      BMI {data.bmi} · {cat.label}
                    </span>
                  )
                })()}
              </span>
            </div>
          </Section>

          <Section title="💰 Pembayaran">
            <Row label="Total Program" value={formatRupiah(data.programPeriod.price)} />
            <Row label="DP (50%)" value={formatRupiah(data.programPeriod.dpAmount)} />
          </Section>

          {/* Invoice section */}
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-gray-50">
              <h3 className="text-sm font-semibold text-gray-700">🧾 Invoice / Tagihan</h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-mono">INV-{data.registrationCode}</span>
                <button
                  onClick={() => setShowInvoice((v) => !v)}
                  className="text-xs text-green-600 hover:text-green-800 font-medium"
                >
                  {showInvoice ? "Sembunyikan ↑" : "Lihat Invoice ↓"}
                </button>
              </div>
            </div>

            {data.status === "CANCELLED" && (
              <div className="mb-3 flex items-center gap-2 bg-red-50 border border-red-100 rounded-lg px-3 py-2 text-sm text-red-700">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                </svg>
                Pendaftaran ini telah dibatalkan. Invoice di bawah hanya sebagai arsip.
              </div>
            )}

            <div className="flex items-center gap-3 mb-3">
              <InvoicePDFButton invoice={invoiceData} />
            </div>

            {showInvoice && (
              <div className="mt-2">
                <InvoicePreview invoice={invoiceData} />
              </div>
            )}
          </div>

          <Section title="🏥 Data Kesehatan">
            <Row label="Keluhan Utama" value={data.healthComplaints.join(", ") || "—"} />
            <Row label="Data Klinis" value={data.clinicalDetails} />
            <Row label="Kondisi Emosi" value={data.emotionState} />
            <Row label="Alergi / Pantangan" value={data.foodAllergies} />
            <Row label="Riwayat Pengobatan" value={data.treatmentHistory} />
            <Row label="Obat / Suplemen" value={data.currentMeds} />
            <Row label="Keyakinan Pulih" value={`${data.confidenceLevel} / 5`} />
          </Section>
        </div>

        {/* Right — status panel */}
        <div className="space-y-4">
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-1">Update Status</h3>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              💡 Jika peserta bayar lunas, set ke <strong>Lunas</strong> dan simpan <em>sebelum</em> mengirim kode konfirmasi.
            </p>

            <div className="space-y-2 mb-4">
              {STATUS_OPTIONS.map((opt) => (
                <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer">
                  <input type="radio" name="status" value={opt.value}
                    checked={status === opt.value}
                    onChange={(e) => setStatus(e.target.value)}
                    className="accent-green-600" />
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${opt.cls}`}>
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>

            <label className="block text-xs text-gray-500 mb-1">Catatan (opsional)</label>
            <textarea value={paymentNote} onChange={(e) => setPaymentNote(e.target.value)}
              rows={3} placeholder="Misal: DP diterima tgl 22 Mei via BCA"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500 resize-none" />

            <button onClick={handleSave} disabled={saving}
              className="mt-3 w-full py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50">
              {saving ? "Menyimpan…" : "Simpan Perubahan"}
            </button>
          </div>

          {/* Quick contact */}
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-500 mb-2">Hubungi Peserta</p>
            <a href={`https://wa.me/${data.whatsapp.replace(/\D/g, "")}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-green-700 hover:text-green-900 font-medium">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat via WhatsApp
            </a>
          </div>

          {/* Reschedule */}
          {data.status !== "CANCELLED" && (
            <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-semibold text-gray-700">🔄 Reschedule</h3>
                <button
                  onClick={showReschedule ? () => { setShowReschedule(false); setSelectedPeriodId(null) } : handleOpenReschedule}
                  className="text-xs text-green-600 hover:text-green-800 font-medium"
                >
                  {showReschedule ? "Tutup ↑" : "Ganti Jadwal ↓"}
                </button>
              </div>
              <p className="text-xs text-gray-400 mb-3">Pindahkan peserta ke periode program yang berbeda.</p>

              {showReschedule && (
                <div>
                  {loadingPeriods ? (
                    <p className="text-xs text-gray-400 py-2">Memuat jadwal…</p>
                  ) : periods.length === 0 ? (
                    <div className="text-center py-3">
                      <p className="text-xs text-gray-500 mb-3">Tidak ada jadwal aktif yang tersedia saat ini.</p>
                      <Link
                        href="/admin/program/7-hari"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Buat Jadwal Baru
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {periods.map((p) => (
                        <label
                          key={p.id}
                          className={`flex items-start gap-2.5 cursor-pointer p-2.5 rounded-lg border transition ${
                            selectedPeriodId === p.id
                              ? "border-green-200 bg-green-50"
                              : "border-gray-100 hover:bg-gray-50"
                          }`}
                        >
                          <input
                            type="radio"
                            name="reschedule_period"
                            value={p.id}
                            checked={selectedPeriodId === p.id}
                            onChange={() => setSelectedPeriodId(p.id)}
                            className="accent-green-600 mt-0.5 flex-shrink-0"
                          />
                          <div>
                            <p className="text-xs font-medium text-gray-800">{p.name}</p>
                            <p className="text-xs text-gray-400">
                              {formatDate(p.startDate)} – {formatDate(p.endDate)}
                            </p>
                            <p className="text-xs text-gray-400">{p.quota - p.filled} slot tersedia</p>
                          </div>
                        </label>
                      ))}
                      <button
                        onClick={handleConfirmReschedule}
                        disabled={!selectedPeriodId || rescheduling}
                        className="mt-1 w-full py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
                      >
                        {rescheduling ? "Memproses…" : "Konfirmasi Reschedule"}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
      <h3 className="text-sm font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-50">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3 text-sm">
      <span className="text-gray-400 w-36 flex-shrink-0">{label}</span>
      <span className="text-gray-800 flex-1 whitespace-pre-wrap">{value}</span>
    </div>
  )
}
