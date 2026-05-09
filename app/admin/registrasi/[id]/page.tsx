"use client"

import { useState, useEffect, useCallback } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { useToast } from "@/components/admin/Toast"

interface Registration {
  id: number
  registrationCode: string
  fullName: string
  birthDate: string
  occupation: string
  whatsapp: string
  address: string
  heightWeight: string
  programPeriod: { name: string; startDate: string; endDate: string; price: number; dpAmount: number }
  healthComplaints: string[]
  clinicalDetails: string
  emotionState: string
  foodAllergies: string
  treatmentHistory: string
  currentMeds: string
  confidenceLevel: number
  status: "PENDING_PAYMENT" | "CONFIRMED" | "CANCELLED"
  paymentNote: string | null
  emailSent: boolean
  submittedAt: string
  confirmedAt: string | null
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
}
function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n)
}

const STATUS_OPTIONS = [
  { value: "PENDING_PAYMENT", label: "Menunggu Bayar", cls: "bg-amber-100 text-amber-700" },
  { value: "CONFIRMED", label: "Terkonfirmasi", cls: "bg-green-100 text-green-700" },
  { value: "CANCELLED", label: "Dibatalkan", cls: "bg-red-100 text-red-600" },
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

  const fetchData = useCallback(async () => {
    const res = await fetch(`/api/admin/registrasi/${params.id}`)
    if (!res.ok) { router.push("/admin/registrasi"); return }
    const json = await res.json()
    setData(json)
    setStatus(json.status)
    setPaymentNote(json.paymentNote ?? "")
    setLoading(false)
  }, [params.id, router])

  useEffect(() => { fetchData() }, [fetchData])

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
      const data = await res.json().catch(() => ({}))
      showToast(data.error ?? "Gagal menyimpan perubahan.", "error")
    }
    setSaving(false)
  }

  if (loading) {
    return <div className="p-8 text-gray-400 text-sm">Memuat data…</div>
  }
  if (!data) return null

  const statusInfo = STATUS_OPTIONS.find((s) => s.value === data.status) ?? STATUS_OPTIONS[0]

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
            <Row label="Tinggi / Berat" value={data.heightWeight} />
          </Section>

          <Section title="💰 Pembayaran">
            <Row label="Total Program" value={formatRupiah(data.programPeriod.price)} />
            <Row label="DP (50%)" value={formatRupiah(data.programPeriod.dpAmount)} />
          </Section>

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
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Update Status</h3>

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
