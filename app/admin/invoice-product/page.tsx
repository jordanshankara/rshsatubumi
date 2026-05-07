import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import InvoiceProductManager from "@/components/admin/invoice/InvoiceProductManager"

export const metadata = { title: "Produk Invoice — Admin RSH" }

export default async function InvoiceProductPage() {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") redirect("/admin")

  const products = await prisma.invoiceProduct.findMany({
    orderBy: [{ category: "asc" }, { name: "asc" }],
  })

  const serialized = products.map((p) => ({ ...p, price: Number(p.price) }))

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Produk / Layanan</h1>
        <p className="text-sm text-gray-500 mt-0.5">Daftar layanan yang bisa dipilih saat membuat invoice</p>
      </div>

      <InvoiceProductManager initialData={serialized} />
    </div>
  )
}
