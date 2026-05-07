import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth"
import { redirect, notFound } from "next/navigation"
import Link from "next/link"
import InvoiceForm from "@/components/admin/invoice/InvoiceForm"

interface Props {
  params: Promise<{ id: string }>
}

export const metadata = { title: "Edit Invoice — Admin RSH" }

export default async function EditInvoicePage({ params }: Props) {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") redirect("/admin")

  const { id } = await params
  const invoiceId = parseInt(id, 10)
  if (isNaN(invoiceId)) notFound()

  const [invoice, paymentDetails, products] = await Promise.all([
    prisma.invoice.findUnique({
      where: { id: invoiceId },
      include: { items: true },
    }),
    prisma.paymentDetail.findMany({
      orderBy: [{ isDefault: "desc" }, { createdAt: "asc" }],
    }),
    prisma.invoiceProduct.findMany({
      where: { isActive: true },
      orderBy: [{ category: "asc" }, { name: "asc" }],
    }),
  ])

  if (!invoice) notFound()

  const serializedDetails = paymentDetails.map((pd) => ({ ...pd }))
  const serializedProducts = products.map((p) => ({ ...p, price: Number(p.price) }))

  const initial = {
    id: invoice.id,
    invoiceNumber: invoice.invoiceNumber,
    clientName: invoice.clientName,
    invoiceDate: invoice.invoiceDate.toISOString().split("T")[0],
    paymentStatus: invoice.paymentStatus as "LUNAS" | "BELUM_LUNAS",
    paymentDetailId: invoice.paymentDetailId,
    notes: invoice.notes,
    items: invoice.items.map((item, idx) => ({
      id: idx + 1,
      description: item.description,
      quantity: item.quantity,
      price: Number(item.price),
      discount: Number(item.discount),
    })),
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/admin/invoice" className="hover:text-gray-700 transition">Invoice</Link>
        <span>›</span>
        <Link href={`/admin/invoice/${invoice.id}`} className="hover:text-gray-700 transition font-mono">
          {invoice.invoiceNumber}
        </Link>
        <span>›</span>
        <span className="text-gray-700 font-medium">Edit</span>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Invoice</h1>

      <InvoiceForm
        paymentDetails={serializedDetails}
        products={serializedProducts}
        initial={initial}
      />
    </div>
  )
}
