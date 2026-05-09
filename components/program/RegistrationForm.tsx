"use client"

import { useState, useEffect, useRef } from "react"
import { Turnstile } from "@marsidev/react-turnstile"

// ── Types ─────────────────────────────────────────────────────────────────────

interface Period {
  id: number
  name: string
  startDate: string
  endDate: string
  price: number
  dpAmount: number
  quota: number
  filled: number
  available: number
}

type Step = "form" | "payment" | "confirmed"

const SESSION_TTL_MS = 24 * 60 * 60 * 1000 // 24 jam

interface Session {
  step: Step
  registrationCode: string
  fullName: string
  periodName: string
  dpAmount: number
  whatsapp: string
  formSnapshot?: FormState
  expiresAt: number
}

// ── Constants ─────────────────────────────────────────────────────────────────

const STORAGE_KEY = "reg7hari_session"
const FORM_KEY = "reg7hari_draft"

// Default fallback values — overridden by /api/settings at runtime
const DEFAULT_WA = "62816677225"
const DEFAULT_BANK = "BCA"
const DEFAULT_ACCOUNT_NUMBER = "5050096370"
const DEFAULT_ACCOUNT_NAME = "SITI ROHMAH"

const HEALTH_OPTIONS = [
  "Diabetes / Gula Darah Tinggi",
  "Hipertensi / Tekanan Darah Tinggi",
  "Kolesterol Tinggi",
  "Asam Urat",
  "Obesitas / Kelebihan Berat Badan",
  "Gangguan Pencernaan (Konstipasi / BAB tidak lancar)",
  "Asam Lambung / GERD",
  "Insomnia / Gangguan Tidur",
  "Kelelahan Kronis",
  "Nyeri Sendi / Otot",
]

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n)
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
}

function buildWaUrl(session: Session, waNumber: string) {
  const text = `Halo Admin RSH Satu Bumi 👋\n\nSaya *${session.fullName}* ingin mengirimkan bukti pembayaran DP untuk:\nProgram: *7 Hari Menuju Sehat Raga & Jiwa*\nPeriode: *${session.periodName}*\n\nTerlampir bukti transfer DP sebesar *${new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(session.dpAmount)}*. Mohon dikonfirmasi. Terima kasih 🙏`
  return `https://api.whatsapp.com/send?phone=${waNumber}&text=${encodeURIComponent(text)}`
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function RegistrationForm() {
  const [step, setStep] = useState<Step>("form")
  const [session, setSession] = useState<Session | null>(null)
  const [showReadOnly, setShowReadOnly] = useState(false)

  const [periods, setPeriods] = useState<Period[]>([])
  const [loadingPeriods, setLoadingPeriods] = useState(true)

  // Dynamic settings from server
  const [siteSettings, setSiteSettings] = useState({
    whatsapp_cs: DEFAULT_WA,
    bank_name: DEFAULT_BANK,
    bank_account_number: DEFAULT_ACCOUNT_NUMBER,
    bank_account_name: DEFAULT_ACCOUNT_NAME,
  })

  const [form, setForm] = useState<FormState>({
    fullName: "",
    birthDate: "",
    occupation: "",
    whatsapp: "",
    address: "",
    heightWeight: "",
    programPeriodId: "",
    healthComplaints: [],
    healthOther: "",
    clinicalDetails: "",
    emotionState: "",
    foodAllergies: "",
    treatmentHistory: "",
    currentMeds: "",
    confidenceLevel: 0,
  })

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [turnstileToken, setTurnstileToken] = useState("")
  const turnstileRef = useRef<{ reset: () => void }>(null)

  const [confirmCode, setConfirmCode] = useState("")
  const [confirming, setConfirming] = useState(false)
  const [confirmError, setConfirmError] = useState("")

  // Restore session on mount
  useEffect(() => {
    fetch("/api/program/7-hari/periods")
      .then((r) => r.json())
      .then((data) => { setPeriods(data); setLoadingPeriods(false) })
      .catch(() => setLoadingPeriods(false))

    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        setSiteSettings((prev) => ({
          whatsapp_cs: data.whatsapp_cs || prev.whatsapp_cs,
          bank_name: data.bank_name || prev.bank_name,
          bank_account_number: data.bank_account_number || prev.bank_account_number,
          bank_account_name: data.bank_account_name || prev.bank_account_name,
        }))
      })
      .catch(() => {}) // silently fall back to defaults

    try {
      const saved = sessionStorage.getItem(STORAGE_KEY)
      if (saved) {
        const s = JSON.parse(saved) as Session
        if (s.expiresAt && Date.now() < s.expiresAt) {
          setSession(s)
          setStep(s.step)
          if (s.formSnapshot) setForm(s.formSnapshot)
        } else {
          sessionStorage.removeItem(STORAGE_KEY)
          sessionStorage.removeItem(FORM_KEY)
        }
      } else {
        const draft = sessionStorage.getItem(FORM_KEY)
        if (draft) setForm(JSON.parse(draft))
      }
    } catch {}
  }, [])

  // Persist form draft
  useEffect(() => {
    if (step !== "form") return
    try { sessionStorage.setItem(FORM_KEY, JSON.stringify(form)) } catch {}
  }, [form, step])

  function saveSession(s: Session) {
    setSession(s)
    setStep(s.step)
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(s)) } catch {}
  }

  function resetSession() {
    try {
      sessionStorage.removeItem(STORAGE_KEY)
      sessionStorage.removeItem(FORM_KEY)
    } catch {}
    setSession(null)
    setStep("form")
    setConfirmCode("")
    setConfirmError("")
    setShowReadOnly(false)
    setForm({
      fullName: "", birthDate: "", occupation: "", whatsapp: "",
      address: "", heightWeight: "", programPeriodId: "",
      healthComplaints: [], healthOther: "", clinicalDetails: "",
      emotionState: "", foodAllergies: "", treatmentHistory: "",
      currentMeds: "", confidenceLevel: 0,
    })
  }

  // ── Form submit ─────────────────────────────────────────────────────────────

  function handleCheckbox(val: string) {
    setForm((prev) => ({
      ...prev,
      healthComplaints: prev.healthComplaints.includes(val)
        ? prev.healthComplaints.filter((v) => v !== val)
        : [...prev.healthComplaints, val],
    }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (form.confidenceLevel === 0) {
      setError("Mohon isi tingkat keyakinan Anda (skala 1–5).")
      return
    }

    const complaints = [...form.healthComplaints]
    if (form.healthOther.trim()) complaints.push(form.healthOther.trim())

    if (complaints.length === 0) {
      setError("Pilih minimal 1 keluhan kesehatan utama.")
      return
    }

    setSubmitting(true)

    try {
      const res = await fetch("/api/program/7-hari/registrasi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          birthDate: form.birthDate,
          occupation: form.occupation,
          whatsapp: form.whatsapp,
          address: form.address,
          heightWeight: form.heightWeight,
          programPeriodId: Number(form.programPeriodId),
          healthComplaints: complaints,
          clinicalDetails: form.clinicalDetails,
          emotionState: form.emotionState,
          foodAllergies: form.foodAllergies,
          treatmentHistory: form.treatmentHistory,
          currentMeds: form.currentMeds,
          confidenceLevel: form.confidenceLevel,
          turnstileToken,
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? "Terjadi kesalahan.")
        setSubmitting(false)
        turnstileRef.current?.reset()
        setTurnstileToken("")
        return
      }

      const selectedPeriod = periods.find((p) => p.id === Number(form.programPeriodId))
      try { sessionStorage.removeItem(FORM_KEY) } catch {}

      saveSession({
        step: "payment",
        registrationCode: data.registrationCode,
        fullName: form.fullName,
        periodName: data.periodName ?? selectedPeriod?.name ?? "",
        dpAmount: data.dpAmount ?? selectedPeriod?.dpAmount ?? 0,
        whatsapp: form.whatsapp,
        formSnapshot: { ...form, healthComplaints: complaints },
        expiresAt: Date.now() + SESSION_TTL_MS,
      })
    } catch {
      setError("Gagal mengirim data. Periksa koneksi internet Anda.")
      setSubmitting(false)
    }
  }

  // ── Payment confirm ─────────────────────────────────────────────────────────

  async function handleConfirm() {
    if (!confirmCode.trim()) return
    setConfirmError("")
    setConfirming(true)

    try {
      const res = await fetch(
        `/api/program/7-hari/registrasi/${confirmCode.trim().toUpperCase()}/confirm`,
        { method: "PATCH" }
      )
      const data = await res.json()

      if (!res.ok) {
        setConfirmError(data.error ?? "Kode tidak valid.")
        setConfirming(false)
        return
      }

      if (session) {
        saveSession({ ...session, step: "confirmed", expiresAt: Date.now() + SESSION_TTL_MS })
      }
    } catch {
      setConfirmError("Gagal menghubungi server. Periksa koneksi Anda.")
      setConfirming(false)
    }
  }

  // ── Render ──────────────────────────────────────────────────────────────────

  if (step === "confirmed" && session) {
    return <ConfirmedView session={session} onClear={() => {
      try { sessionStorage.removeItem(STORAGE_KEY) } catch {}
    }} />
  }

  if (step === "payment" && session) {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center pb-2">
          <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900">Data Berhasil Diterima!</h2>
          <p className="text-sm text-gray-500 mt-1">Halo, <span className="font-medium text-gray-700">{session.fullName}</span>. Lanjutkan ke langkah pembayaran di bawah.</p>
        </div>

        {/* Langkah Pembayaran */}
        <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-6">
          <h3 className="text-base font-semibold text-amber-800 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            Langkah Pembayaran
          </h3>

          <ol className="space-y-4 mb-5">
            <PayStep n={1}>
              Transfer DP sebesar{" "}
              <span className="font-bold">{formatRupiah(session.dpAmount)}</span>{" "}
              ke rekening:
              <div className="mt-2 bg-white rounded-lg p-3 border border-amber-100 text-sm space-y-1">
                <p><span className="text-gray-500">Bank:</span> <span className="font-semibold">{siteSettings.bank_name}</span></p>
                <p><span className="text-gray-500">No. Rekening:</span> <span className="font-semibold tracking-wide">{siteSettings.bank_account_number}</span></p>
                <p><span className="text-gray-500">Atas Nama:</span> <span className="font-semibold">{siteSettings.bank_account_name}</span></p>
              </div>
            </PayStep>
            <PayStep n={2}>
              Kirimkan bukti transfer ke WhatsApp admin beserta kode pendaftaran Anda.
            </PayStep>
            <PayStep n={3}>
              Admin akan mengkonfirmasi dan mengirimkan <span className="font-semibold">kode konfirmasi</span> kepada Anda.
            </PayStep>
          </ol>

          <a
            href={buildWaUrl(session, siteSettings.whatsapp_cs)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-sm transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Kirim Bukti Pembayaran via WhatsApp
          </a>
        </div>

        {/* Kode Konfirmasi */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-base font-semibold text-gray-800 mb-1">Sudah Dapat Kode dari CS?</h3>
          <p className="text-sm text-gray-500 mb-4">Masukkan kode yang dikirimkan CS setelah pembayaran DP dikonfirmasi.</p>

          <div className="flex gap-3">
            <input
              type="text"
              value={confirmCode}
              onChange={(e) => setConfirmCode(e.target.value.toUpperCase())}
              placeholder="Masukkan kode dari CS"
              className="input font-mono tracking-widest flex-1 uppercase"
              maxLength={12}
            />
            <button
              onClick={handleConfirm}
              disabled={confirming || !confirmCode.trim()}
              className="px-5 py-2 bg-green-600 text-white text-sm font-semibold rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              {confirming ? "Memproses…" : "Daftar"}
            </button>
          </div>

          {confirmError && (
            <p className="text-sm text-red-600 mt-2">{confirmError}</p>
          )}
        </div>

        {/* Lihat data read-only */}
        <div className="text-center">
          <button
            onClick={() => setShowReadOnly((v) => !v)}
            className="text-sm text-gray-400 hover:text-gray-600 underline underline-offset-2 transition-colors"
          >
            {showReadOnly ? "Sembunyikan data yang saya isi" : "Lihat data yang saya isi →"}
          </button>
        </div>

        {showReadOnly && <ReadOnlyFormView form={form} periods={periods} />}

        {/* Reset */}
        <div className="text-center pt-2">
          <button
            onClick={() => {
              if (confirm("Yakin ingin mengisi ulang form dari awal? Data yang sudah terkirim tidak akan terhapus dari sistem.")) {
                resetSession()
              }
            }}
            className="text-xs text-gray-300 hover:text-red-400 transition-colors"
          >
            Isi ulang form dari awal
          </button>
        </div>
      </div>
    )
  }

  // ── Step: form ──────────────────────────────────────────────────────────────

  const selectedPeriod = periods.find((p) => p.id === Number(form.programPeriodId))

  return (
    <form onSubmit={handleSubmit} className="space-y-10">

      {/* Data Pribadi */}
      <section>
        <h2 className="text-lg font-semibold text-green-800 border-b border-green-100 pb-3 mb-6">
          👤 Data Pribadi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Nama Lengkap" required>
            <input type="text" value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="input" placeholder="Nama sesuai KTP" required />
          </Field>
          <Field label="Tanggal Lahir" required>
            <input type="date" value={form.birthDate}
              onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
              className="input" required />
          </Field>
          <Field label="Pekerjaan / Profesi Saat Ini" required
            hint="Membantu kami memahami ritme aktivitas harian dan tingkat stres Anda.">
            <input type="text" value={form.occupation}
              onChange={(e) => setForm({ ...form, occupation: e.target.value })}
              className="input" placeholder="Contoh: Wiraswasta, Ibu Rumah Tangga" required />
          </Field>
          <Field label="Nomor WhatsApp Aktif" required>
            <input type="tel" value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              className="input" placeholder="Contoh: 08123456789" required />
          </Field>
          <Field label="Tinggi Badan (cm) / Berat Badan (kg)" required className="md:col-span-2">
            <input type="text" value={form.heightWeight}
              onChange={(e) => setForm({ ...form, heightWeight: e.target.value })}
              className="input" placeholder="Contoh: 165 cm / 70 kg" required />
          </Field>
          <Field label="Alamat Domisili" required className="md:col-span-2">
            <textarea value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="input min-h-[80px]" placeholder="Alamat lengkap tempat tinggal saat ini" required />
          </Field>
        </div>
      </section>

      {/* Pilih Periode */}
      <section>
        <h2 className="text-lg font-semibold text-green-800 border-b border-green-100 pb-3 mb-6">
          📅 Pilih Periode Program
        </h2>
        {loadingPeriods ? (
          <p className="text-gray-400 text-sm">Memuat jadwal…</p>
        ) : periods.length === 0 ? (
          <p className="text-amber-600 text-sm">Saat ini belum ada periode yang tersedia.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {periods.map((p) => {
              const full = p.available <= 0
              const selected = form.programPeriodId === String(p.id)
              return (
                <label key={p.id}
                  className={`relative flex flex-col gap-1 border-2 rounded-xl p-4 cursor-pointer transition-all
                    ${full ? "opacity-50 cursor-not-allowed border-gray-200 bg-gray-50"
                      : selected ? "border-green-600 bg-green-50"
                      : "border-gray-200 hover:border-green-400 bg-white"}`}>
                  <input type="radio" name="period" value={p.id} disabled={full}
                    checked={selected}
                    onChange={(e) => setForm({ ...form, programPeriodId: e.target.value })}
                    className="sr-only" />
                  <span className="font-semibold text-gray-900">{p.name}</span>
                  <span className="text-sm text-gray-500">
                    {formatDate(p.startDate)} – {formatDate(p.endDate)}
                  </span>
                  <span className="text-sm font-medium text-green-700 mt-1">
                    {formatRupiah(p.price)}{" "}
                    <span className="font-normal text-gray-400">· DP {formatRupiah(p.dpAmount)}</span>
                  </span>
                  <span className={`text-xs mt-1 ${full ? "text-red-500" : "text-gray-400"}`}>
                    {full ? "Kuota penuh" : `Sisa ${p.available} dari ${p.quota} tempat`}
                  </span>
                  {selected && (
                    <span className="absolute top-3 right-3 w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                  )}
                </label>
              )
            })}
          </div>
        )}
        {selectedPeriod && (
          <p className="text-xs text-gray-400 mt-3">
            DP yang perlu ditransfer: <span className="font-semibold text-gray-600">{formatRupiah(selectedPeriod.dpAmount)}</span>
          </p>
        )}
      </section>

      {/* Data Kesehatan */}
      <section>
        <h2 className="text-lg font-semibold text-green-800 border-b border-green-100 pb-3 mb-6">
          🏥 Data Kesehatan
        </h2>
        <div className="space-y-6">
          <Field label="Keluhan Kesehatan Utama" required>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
              {HEALTH_OPTIONS.map((opt) => (
                <label key={opt} className="flex items-start gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.healthComplaints.includes(opt)}
                    onChange={() => handleCheckbox(opt)}
                    className="mt-0.5 accent-green-600" />
                  <span className="text-sm text-gray-700">{opt}</span>
                </label>
              ))}
              <div className="sm:col-span-2 flex items-center gap-2">
                <span className="text-sm text-gray-500 whitespace-nowrap">Lainnya:</span>
                <input type="text" value={form.healthOther}
                  onChange={(e) => setForm({ ...form, healthOther: e.target.value })}
                  className="input flex-1" placeholder="Sebutkan keluhan lain…" />
              </div>
            </div>
          </Field>

          <Field label="Detail Kondisi Fisik & Angka Klinis" required
            hint="Tuliskan angka terakhir yang Anda ingat. Misal: Gula darah 150, Tensi 140/90, Kolesterol 220">
            <textarea value={form.clinicalDetails}
              onChange={(e) => setForm({ ...form, clinicalDetails: e.target.value })}
              className="input min-h-[90px]" placeholder="Isi kondisi dan angka klinis Anda…" required />
          </Field>

          <Field label="Kondisi Emosi yang Dominan Akhir-Akhir Ini" required
            hint="Apakah ada rasa takut berlebih, cemas, stres pekerjaan, atau sulit tidur? Ceritakan dengan nyaman.">
            <textarea value={form.emotionState}
              onChange={(e) => setForm({ ...form, emotionState: e.target.value })}
              className="input min-h-[90px]" placeholder="Ceritakan kondisi emosi Anda…" required />
          </Field>

          <Field label="Alergi atau Pantangan Makanan" required
            hint="Misal: kacang, gluten, susu, dll. Ketik 'Tidak ada' jika tidak ada.">
            <input type="text" value={form.foodAllergies}
              onChange={(e) => setForm({ ...form, foodAllergies: e.target.value })}
              className="input" placeholder="Sebutkan atau ketik 'Tidak ada'" required />
          </Field>

          <Field label="Riwayat Pengobatan / Terapi di Tempat Lain" required
            hint="Pernah menjalani pengobatan klinis, terapi, atau diet khusus?">
            <textarea value={form.treatmentHistory}
              onChange={(e) => setForm({ ...form, treatmentHistory: e.target.value })}
              className="input min-h-[80px]" placeholder="Sebutkan atau ketik 'Belum pernah'" required />
          </Field>

          <Field label="Konsumsi Obat / Suplemen Saat Ini" required
            hint="Sebutkan obat-obatan medis atau herbal yang rutin dikonsumsi beserta durasinya.">
            <textarea value={form.currentMeds}
              onChange={(e) => setForm({ ...form, currentMeds: e.target.value })}
              className="input min-h-[80px]" placeholder="Sebutkan atau ketik 'Tidak ada'" required />
          </Field>

          <Field label="Seberapa Yakin Anda Pulih Setelah Mengikuti Program Ini?" required>
            <div className="flex gap-3 mt-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button"
                  onClick={() => setForm({ ...form, confidenceLevel: n })}
                  className={`w-11 h-11 rounded-full border-2 font-semibold text-sm transition-all
                    ${form.confidenceLevel === n
                      ? "border-green-600 bg-green-600 text-white"
                      : "border-gray-300 text-gray-500 hover:border-green-400"}`}>
                  {n}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-1">1 = Kurang yakin &nbsp;·&nbsp; 5 = Sangat yakin</p>
          </Field>
        </div>
      </section>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">{error}</div>
      )}

      <Turnstile
        ref={turnstileRef}
        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
        onSuccess={(token) => setTurnstileToken(token)}
        onExpire={() => setTurnstileToken("")}
        onError={() => setTurnstileToken("")}
        options={{ theme: "light" }}
      />

      <button
        type="submit"
        disabled={submitting || !form.programPeriodId || form.confidenceLevel === 0 || !turnstileToken}
        className="w-full py-4 rounded-xl bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-base transition-colors">
        {submitting ? "Mengirim Data…" : "Daftar Sekarang"}
      </button>
    </form>
  )
}

// ── Confirmed View ────────────────────────────────────────────────────────────

function ConfirmedView({ session, onClear }: { session: Session; onClear: () => void }) {
  return (
    <div className="text-center py-4 space-y-6">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Pembayaran Dikonfirmasi!</h2>
        <p className="text-sm text-gray-500 mt-2">Pendaftaran Anda telah selesai. Sampai jumpa di program!</p>
      </div>
      <div className="bg-green-50 border-2 border-green-200 rounded-xl p-5">
        <p className="text-xs text-green-700 font-semibold tracking-widest uppercase mb-2">Kode Pendaftaran</p>
        <p className="text-3xl font-bold text-green-700 tracking-widest font-mono">{session.registrationCode}</p>
      </div>
      <a
        href="/"
        onClick={onClear}
        className="inline-block w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold transition-colors"
      >
        Kembali ke Beranda
      </a>
    </div>
  )
}

// ── Read-Only Form View ───────────────────────────────────────────────────────

interface FormState {
  fullName: string; birthDate: string; occupation: string; whatsapp: string;
  address: string; heightWeight: string; programPeriodId: string;
  healthComplaints: string[]; healthOther: string; clinicalDetails: string;
  emotionState: string; foodAllergies: string; treatmentHistory: string;
  currentMeds: string; confidenceLevel: number;
}

function ReadOnlyFormView({ form, periods }: { form: FormState; periods: Period[] }) {
  const period = periods.find((p) => p.id === Number(form.programPeriodId))
  const complaints = [...(form.healthComplaints ?? [])]
  if (form.healthOther?.trim()) complaints.push(form.healthOther.trim())

  return (
    <div className="border-2 border-orange-200 rounded-xl overflow-hidden">
      <div className="bg-orange-50 border-b border-orange-200 px-5 py-3 flex items-center gap-2">
        <svg className="w-4 h-4 text-orange-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <p className="text-sm text-orange-700 font-medium">
          Data tidak dapat diubah. Hubungi CS untuk memberikan data terbaru.
        </p>
      </div>
      <div className="p-5 space-y-3 text-sm">
        <ReadRow label="Nama Lengkap" value={form.fullName} />
        <ReadRow label="Tanggal Lahir" value={form.birthDate ? new Date(form.birthDate).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "—"} />
        <ReadRow label="Pekerjaan" value={form.occupation} />
        <ReadRow label="WhatsApp" value={form.whatsapp} />
        <ReadRow label="Tinggi / Berat" value={form.heightWeight} />
        <ReadRow label="Alamat" value={form.address} />
        <ReadRow label="Periode" value={period ? `${period.name} (${formatDate(period.startDate)} – ${formatDate(period.endDate)})` : "—"} />
        <ReadRow label="Keluhan" value={complaints.length > 0 ? complaints.join(", ") : "—"} />
        <ReadRow label="Data Klinis" value={form.clinicalDetails} />
        <ReadRow label="Kondisi Emosi" value={form.emotionState} />
        <ReadRow label="Alergi" value={form.foodAllergies} />
        <ReadRow label="Riwayat Pengobatan" value={form.treatmentHistory} />
        <ReadRow label="Obat / Suplemen" value={form.currentMeds} />
        <ReadRow label="Keyakinan Pulih" value={`${form.confidenceLevel} / 5`} />
      </div>
    </div>
  )
}

function ReadRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <span className="w-36 flex-shrink-0 text-gray-400">{label}</span>
      <span className="text-gray-800 flex-1">{value || "—"}</span>
    </div>
  )
}

// ── Field Helpers ─────────────────────────────────────────────────────────────

function Field({
  label, required, hint, children, className = "",
}: {
  label: string; required?: boolean; hint?: string; children: React.ReactNode; className?: string
}) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {hint && <p className="text-xs text-gray-400 mb-2">{hint}</p>}
      {children}
    </div>
  )
}

function PayStep({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-sm text-amber-800">
      <span className="w-6 h-6 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
        {n}
      </span>
      <span className="flex-1">{children}</span>
    </li>
  )
}
