import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import PaymentDetailManager from "@/components/admin/invoice/PaymentDetailManager"

export const metadata = { title: "Rekening Pembayaran — Admin RSH" }

export default async function PaymentDetailPage() {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") redirect("/admin")

  const paymentDetails = await prisma.paymentDetail.findMany({
    orderBy: [{ isDefault: "desc" }, { createdAt: "asc" }],
  })

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Rekening Pembayaran</h1>
        <p className="text-sm text-gray-500 mt-0.5">Kelola informasi rekening bank yang ditampilkan di invoice</p>
      </div>

      <PaymentDetailManager initialData={paymentDetails} />
    </div>
  )
}
