import { prisma } from "@/lib/db"
import { randomBytes } from "crypto"

// ── Code Generator ────────────────────────────────────────────────────────────

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789" // no I, O, 0, 1 (ambiguous)

// Cryptographically secure random code (30^6 = ~729 million combinations)
function randomCode(length = 6): string {
  const bytes = randomBytes(length)
  return Array.from(bytes).map((b) => CHARS[b % CHARS.length]).join("")
}

export async function generateRegistrationCode(): Promise<string> {
  let code: string
  let exists = true
  do {
    code = `RSH-7H-${randomCode(6)}`
    const found = await prisma.registration.findUnique({
      where: { registrationCode: code },
    })
    exists = !!found
  } while (exists)
  return code
}

// ── HTML Escaping ─────────────────────────────────────────────────────────────

function escHtml(s: string): string {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
}

// ── Formatter ─────────────────────────────────────────────────────────────────

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value)
}

export interface RegistrationEmailData {
  registrationCode: string
  fullName: string
  birthDate: string
  occupation: string
  whatsapp: string
  address: string
  heightWeight: string
  programPeriodName: string
  programStartDate: string
  programEndDate: string
  price: number
  dpAmount: number
  healthComplaints: string[]
  clinicalDetails: string
  emotionState: string
  foodAllergies: string
  treatmentHistory: string
  currentMeds: string
  confidenceLevel: number
  submittedAt: string
}

export function buildEmailHtml(data: RegistrationEmailData): string {
  const complaints =
    data.healthComplaints.length > 0
      ? data.healthComplaints.join(", ")
      : "—"

  const period = `${data.programPeriodName} (${formatDate(data.programStartDate)} – ${formatDate(data.programEndDate)})`

  return `
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Pendaftaran Baru</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;max-width:600px;width:100%;">

        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#166534,#15803d);padding:28px 32px;">
            <p style="margin:0;color:#bbf7d0;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Rumah Sehat Holistik Satu Bumi</p>
            <h1 style="margin:8px 0 4px;color:#ffffff;font-size:20px;">🎉 Pendaftaran Baru Masuk</h1>
            <p style="margin:0;color:#86efac;font-size:13px;">Program 7 Hari Menuju Sehat Raga &amp; Jiwa</p>
          </td>
        </tr>

        <!-- Kode Pendaftaran -->
        <tr>
          <td style="padding:24px 32px 0;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0fdf4;border:2px solid #86efac;border-radius:10px;padding:16px 20px;">
              <tr>
                <td>
                  <p style="margin:0 0 4px;color:#166534;font-size:11px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;">Kode Pendaftaran</p>
                  <p style="margin:0;color:#15803d;font-size:28px;font-weight:bold;letter-spacing:4px;">${escHtml(data.registrationCode)}</p>
                  <p style="margin:8px 0 0;color:#4b7c5e;font-size:12px;">Kirimkan kode ini ke peserta setelah DP diterima.</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Data Pribadi -->
        <tr>
          <td style="padding:24px 32px 0;">
            <p style="margin:0 0 12px;color:#166534;font-size:13px;font-weight:bold;border-bottom:1px solid #e5e7eb;padding-bottom:6px;">👤 DATA PRIBADI</p>
            ${row("Nama Lengkap", escHtml(data.fullName))}
            ${row("Tanggal Lahir", escHtml(formatDate(data.birthDate)))}
            ${row("Pekerjaan", escHtml(data.occupation))}
            ${row("WhatsApp", escHtml(data.whatsapp))}
            ${row("Alamat", escHtml(data.address))}
            ${row("Tinggi / Berat Badan", escHtml(data.heightWeight))}
          </td>
        </tr>

        <!-- Program -->
        <tr>
          <td style="padding:20px 32px 0;">
            <p style="margin:0 0 12px;color:#166534;font-size:13px;font-weight:bold;border-bottom:1px solid #e5e7eb;padding-bottom:6px;">📅 PROGRAM YANG DIPILIH</p>
            ${row("Periode", escHtml(period))}
            ${row("Biaya Program", escHtml(formatRupiah(data.price)))}
            ${row("DP (50%)", escHtml(formatRupiah(data.dpAmount)))}
          </td>
        </tr>

        <!-- Data Kesehatan -->
        <tr>
          <td style="padding:20px 32px 0;">
            <p style="margin:0 0 12px;color:#166534;font-size:13px;font-weight:bold;border-bottom:1px solid #e5e7eb;padding-bottom:6px;">🏥 DATA KESEHATAN</p>
            ${row("Keluhan Utama", escHtml(complaints))}
            ${row("Data Klinis", escHtml(data.clinicalDetails || "—"))}
            ${row("Kondisi Emosi", escHtml(data.emotionState || "—"))}
            ${row("Alergi / Pantangan", escHtml(data.foodAllergies || "—"))}
            ${row("Riwayat Pengobatan", escHtml(data.treatmentHistory || "—"))}
            ${row("Obat / Suplemen", escHtml(data.currentMeds || "—"))}
            ${row("Keyakinan Pulih", `${Number(data.confidenceLevel)} / 5`)}
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="padding:24px 32px 32px;">
            <p style="margin:0;color:#9ca3af;font-size:11px;text-align:center;">
              Dikirim otomatis oleh sistem RSH Satu Bumi • ${new Date(data.submittedAt).toLocaleString("id-ID")}
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>
`
}

function row(label: string, value: string): string {
  return `
  <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:8px;">
    <tr>
      <td width="40%" style="color:#6b7280;font-size:12px;padding:4px 0;vertical-align:top;">${label}</td>
      <td style="color:#111827;font-size:13px;padding:4px 0;vertical-align:top;">${value}</td>
    </tr>
  </table>`
}
