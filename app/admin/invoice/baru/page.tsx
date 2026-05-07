import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import InvoiceForm from "@/components/admin/invoice/InvoiceForm"

export const metadata = { title: "Buat Invoice — Admin RSH" }

export default async function BuatInvoicePage() {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") redirect("/admin")

  const [paymentDetails, products] = await Promise.all([
    prisma.paymentDetail.findMany({
      orderBy: [{ isDefault: "desc" }, { createdAt: "asc" }],
    }),
    prisma.invoiceProduct.findMany({
      where: { isActive: true },
      orderBy: [{ category: "asc" }, { name: "asc" }],
    }),
  ])

  const serializedDetails = paymentDetails.map((pd) => ({ ...pd }))
  const serializedProducts = products.map((p) => ({ ...p, price: Number(p.price) }))

  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/admin/invoice" className="hover:text-gray-700 transition">Invoice</Link>
        <span>›</span>
        <span className="text-gray-700 font-medium">Buat Baru</span>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">Buat Invoice Baru</h1>

      <InvoiceForm
        paymentDetails={serializedDetails}
        products={serializedProducts}
      />
    </div>
  )
}
