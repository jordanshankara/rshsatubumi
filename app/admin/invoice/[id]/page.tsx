import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth"
import { redirect, notFound } from "next/navigation"
import Link from "next/link"
import InvoicePreview from "@/components/admin/invoice/InvoicePreview"
import InvoiceActions from "@/components/admin/invoice/InvoiceActions"
import InvoicePDFButton from "@/components/admin/invoice/InvoicePDFButton"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const invoice = await prisma.invoice.findUnique({
    where: { id: parseInt(id, 10) },
    select: { invoiceNumber: true },
  })
  return { title: `${invoice?.invoiceNumber ?? "Invoice"} — Admin RSH` }
}

export default async function InvoiceDetailPage({ params }: Props) {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") redirect("/admin")

  const { id } = await params
  const invoiceId = parseInt(id, 10)
  if (isNaN(invoiceId)) notFound()

  const invoice = await prisma.invoice.findUnique({
    where: { id: invoiceId },
    include: {
      items: true,
      paymentDetail: true,
      author: { select: { id: true, name: true } },
      registration: { select: { id: true, registrationCode: true } },
    },
  })

  if (!invoice) notFound()

  // Serialize Decimal fields
  const serialized = {
    ...invoice,
    invoiceDate: invoice.invoiceDate.toISOString(),
    totalAmount: Number(invoice.totalAmount),
    author: invoice.author ?? undefined,
    items: invoice.items.map((item) => ({
      ...item,
      price: Number(item.price),
      discount: Number(item.discount),
    })),
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <Link href="/admin/invoice" className="hover:text-gray-700 transition">Invoice</Link>
        <span>›</span>
        <span className="text-gray-700 font-medium font-mono">{invoice.invoiceNumber}</span>
      </div>

      {/* Action bar */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <Link
          href="/admin/invoice"
          className="text-sm text-gray-500 hover:text-gray-700 transition flex items-center gap-1.5"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali
        </Link>
        {invoice.registration && (
          <Link
            href={`/admin/registrasi/${invoice.registration.id}`}
            className="text-sm text-blue-600 hover:text-blue-700 transition flex items-center gap-1.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            Lihat Pendaftaran {invoice.registration.registrationCode}
          </Link>
        )}
        <div className="flex-1" />
        <InvoicePDFButton invoice={serialized} />
        {!invoice.isSystemGenerated && (
          <InvoiceActions invoiceId={invoice.id} invoiceNumber={invoice.invoiceNumber} />
        )}
      </div>

      <InvoicePreview invoice={serialized} />
    </div>
  )
}
