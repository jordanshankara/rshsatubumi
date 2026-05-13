import { google } from "googleapis"
import type { RegistrationEmailData } from "@/lib/registration"
import { formatDate, formatRupiah } from "@/lib/registration"

function getAuth() {
  const privateKey = (process.env.GOOGLE_PRIVATE_KEY ?? "").replace(/\\n/g, "\n")
  return new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: privateKey,
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  })
}

// Column headers — must match the order of values in appendRegistration
export const SHEET_HEADERS = [
  "Kode Pendaftaran",
  "Tanggal Submit",
  "Status",
  "Nama Lengkap",
  "Tanggal Lahir",
  "Pekerjaan",
  "WhatsApp",
  "Alamat",
  "Tinggi / Berat",
  "Periode Program",
  "Biaya Program",
  "DP (50%)",
  "Keluhan Utama",
  "Data Klinis",
  "Kondisi Emosi",
  "Alergi / Pantangan",
  "Riwayat Pengobatan",
  "Obat / Suplemen",
  "Keyakinan Pulih (1-5)",
]

export async function ensureSheetHeaders(spreadsheetId: string) {
  const auth = getAuth()
  const sheets = google.sheets({ version: "v4", auth })
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: "Sheet1!A1:S1",
  })
  const firstRow = res.data.values?.[0]
  if (!firstRow || firstRow.length === 0) {
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: "Sheet1!A1",
      valueInputOption: "RAW",
      requestBody: { values: [SHEET_HEADERS] },
    })
  }
}

export async function appendRegistration(
  data: RegistrationEmailData
): Promise<string | null> {
  const spreadsheetId = process.env.GOOGLE_SHEETS_ID_7HARI
  if (!spreadsheetId) return null

  const auth = getAuth()
  const sheets = google.sheets({ version: "v4", auth })

  await ensureSheetHeaders(spreadsheetId)

  const period = `${data.programPeriodName} (${formatDate(data.programStartDate)} – ${formatDate(data.programEndDate)})`
  const row = [
    data.registrationCode,
    new Date(data.submittedAt).toLocaleString("id-ID"),
    "PENDING_PAYMENT",
    data.fullName,
    formatDate(data.birthDate),
    data.occupation,
    data.whatsapp,
    data.address,
    data.heightWeight,
    period,
    formatRupiah(data.price),
    formatRupiah(data.dpAmount),
    data.healthComplaints.join(", "),
    data.clinicalDetails,
    data.emotionState,
    data.foodAllergies,
    data.treatmentHistory,
    data.currentMeds,
    String(data.confidenceLevel),
  ]

  const res = await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Sheet1!A1",
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: [row] },
  })

  // Return the row range (e.g. "Sheet1!A5:S5") as sheetsRowId
  return res.data.updates?.updatedRange ?? null
}

export async function updateSheetStatus(
  sheetsRowId: string,
  status: string
): Promise<void> {
  const spreadsheetId = process.env.GOOGLE_SHEETS_ID_7HARI
  if (!spreadsheetId || !sheetsRowId) return

  // sheetsRowId looks like "Sheet1!A5:S5" — extract row number to update column C (Status)
  const match = sheetsRowId.match(/!A(\d+)/)
  if (!match) return
  const rowNum = match[1]

  const auth = getAuth()
  const sheets = google.sheets({ version: "v4", auth })
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `Sheet1!C${rowNum}`,
    valueInputOption: "RAW",
    requestBody: { values: [[status]] },
  })
}
