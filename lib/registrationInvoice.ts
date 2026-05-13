import type { InvoicePreviewData } from "@/components/admin/invoice/InvoicePreview"
import { formatRupiah } from "@/lib/invoice"
import { prisma } from "@/lib/db"

type RegistrationStatus = "PENDING_PAYMENT" | "CONFIRMED" | "FULLY_PAID" | "CANCELLED"

interface SiteSettings {
  bank_name: string
  bank_account_number: string
  bank_account_name: string
}

function fmtDate(iso: string | Date) {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
}

export async function syncRegistrationInvoice(registrationId: number): Promise<void> {
  const [reg, defaultPayment] = await Promise.all([
    prisma.registration.findUnique({
      where: { id: registrationId },
      include: { programPeriod: true, invoice: { select: { id: true } } },
    }),
    prisma.paymentDetail.findFirst({ where: { isDefault: true }, select: { id: true } }),
  ])
  if (!reg) return

  const period = reg.programPeriod
  const isFullyPaid = reg.status === "FULLY_PAID"
  const isPaid = reg.status === "CONFIRMED" || reg.status === "FULLY_PAID"
  const isCancelled = reg.status === "CANCELLED"
  const isPending = reg.status === "PENDING_PAYMENT"

  const amount = isFullyPaid ? period.price : period.dpAmount
  const paymentStatus = isCancelled ? "DIBATALKAN" : isPaid ? "LUNAS" : "BELUM_LUNAS"
  const invoiceNumber = `INV-${reg.registrationCode}`
  const periodLabel = `${period.name} · ${fmtDate(period.startDate)} – ${fmtDate(period.endDate)}`
  const description = isFullyPaid
    ? `Program 7 Hari Menuju Sehat Raga & Jiwa\n${periodLabel}`
    : `DP (50%) Program 7 Hari Menuju Sehat Raga & Jiwa\n${periodLabel}`
  const notes = isCancelled
    ? "Pendaftaran dibatalkan."
    : (!isPaid ? `Sisa pelunasan ${formatRupiah(period.price - period.dpAmount)} dibayarkan saat check-in.` : null)
  const paymentDetailId = isPending ? (defaultPayment?.id ?? null) : null

  if (reg.invoice) {
    await prisma.$transaction(async (tx) => {
      await tx.invoiceItem.deleteMany({ where: { invoiceId: reg.invoice!.id } })
      await tx.invoice.update({
        where: { id: reg.invoice!.id },
        data: {
          clientName: reg.fullName,
          paymentStatus,
          totalAmount: amount,
          notes,
          paymentDetailId,
          items: { create: [{ description, quantity: 1, price: amount, discount: 0 }] },
        },
      })
    })
  } else {
    await prisma.invoice.create({
      data: {
        invoiceNumber,
        clientName: reg.fullName,
        invoiceDate: reg.submittedAt,
        paymentStatus,
        totalAmount: amount,
        notes,
        authorId: null,
        isSystemGenerated: true,
        registrationId,
        paymentDetailId,
        items: { create: [{ description, quantity: 1, price: amount, discount: 0 }] },
      },
    })
  }
}

export function buildRegistrationInvoice(
  registration: {
    id: number
    registrationCode: string
    fullName: string
    submittedAt: string
    status: RegistrationStatus
  },
  period: {
    name: string
    startDate: string
    endDate: string
    price: number
    dpAmount: number
  },
  siteSettings: SiteSettings
): InvoicePreviewData {
  const isFullyPaid = registration.status === "FULLY_PAID"
  const isPaid = registration.status === "CONFIRMED" || registration.status === "FULLY_PAID"

  const amount = isFullyPaid ? period.price : period.dpAmount
  const remaining = period.price - period.dpAmount

  const periodLabel = `${period.name} · ${fmtDate(period.startDate)} – ${fmtDate(period.endDate)}`

  const description = isFullyPaid
    ? `Program 7 Hari Menuju Sehat Raga & Jiwa\n${periodLabel}`
    : `DP (50%) Program 7 Hari Menuju Sehat Raga & Jiwa\n${periodLabel}`

  const notes = isFullyPaid
    ? null
    : `Total program: ${formatRupiah(period.price)}  ·  Sisa pelunasan ${formatRupiah(remaining)} dibayarkan saat check-in program.`

  const filenameSuffix =
    registration.status === "FULLY_PAID"      ? "03" :
    registration.status === "CONFIRMED"        ? "02" : "01"

  return {
    id: registration.id,
    invoiceNumber: `INV-${registration.registrationCode}`,
    filenameSuffix,
    clientName: registration.fullName,
    invoiceDate: registration.submittedAt,
    paymentStatus: registration.status === "CANCELLED" ? "DIBATALKAN" : isPaid ? "LUNAS" : "BELUM_LUNAS",
    totalAmount: amount,
    notes,
    paymentDetail: !isPaid
      ? {
          bankName: siteSettings.bank_name,
          accountNumber: siteSettings.bank_account_number,
          accountName: siteSettings.bank_account_name,
        }
      : null,
    items: [
      {
        id: 1,
        description,
        quantity: 1,
        price: amount,
        discount: 0,
      },
    ],
  }
}
