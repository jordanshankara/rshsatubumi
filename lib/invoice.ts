import { prisma } from "@/lib/db"

// ── Types ─────────────────────────────────────────────────────────────────────

export interface InvoiceItemInput {
  description: string
  quantity: number
  price: number          // as number (not Decimal)
  discount: number       // 0–100 (percentage)
}

export interface InvoiceInput {
  clientName: string
  invoiceDate: string    // YYYY-MM-DD
  paymentStatus: "LUNAS" | "BELUM_LUNAS"
  paymentDetailId?: number | null
  notes?: string | null
  items: InvoiceItemInput[]
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Menghitung subtotal satu baris item setelah diskon.
 */
export function calcSubtotal(qty: number, price: number, discount: number): number {
  return qty * price * (1 - discount / 100)
}

/**
 * Menghitung total semua item.
 */
export function calcTotal(items: InvoiceItemInput[]): number {
  return items.reduce((sum, item) => sum + calcSubtotal(item.quantity, item.price, item.discount), 0)
}

/**
 * Menghasilkan nomor invoice format INV-YYYYMMDD-XXXX (sequential per hari).
 */
export async function generateInvoiceNumber(): Promise<string> {
  const today = new Date()
  const y = today.getFullYear()
  const m = String(today.getMonth() + 1).padStart(2, "0")
  const d = String(today.getDate()).padStart(2, "0")
  const dateStr = `${y}${m}${d}`
  const prefix = `INV-${dateStr}-`

  const lastInvoice = await prisma.invoice.findFirst({
    where: { invoiceNumber: { startsWith: prefix } },
    orderBy: { invoiceNumber: "desc" },
    select: { invoiceNumber: true },
  })

  let seq = 1
  if (lastInvoice) {
    const parts = lastInvoice.invoiceNumber.split("-")
    seq = parseInt(parts[parts.length - 1], 10) + 1
  }

  return `${prefix}${String(seq).padStart(4, "0")}`
}

/**
 * Format angka ke Rupiah (dipakai di server dan client).
 */
export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value)
}
