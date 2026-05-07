import { NextRequest, NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import { prisma } from "@/lib/db"

interface Context {
  params: Promise<{ id: string }>
}

export async function PUT(req: NextRequest, { params }: Context) {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id: idStr } = await params
  const id = parseInt(idStr, 10)
  if (isNaN(id)) return NextResponse.json({ error: "ID tidak valid" }, { status: 400 })

  const body = await req.json().catch(() => null)
  if (!body?.bankName || !body?.accountNumber || !body?.accountName) {
    return NextResponse.json({ error: "Nama bank, nomor rekening, dan nama pemilik wajib diisi." }, { status: 400 })
  }

  // If setting as default, unset all others first
  if (body.isDefault) {
    await prisma.paymentDetail.updateMany({ where: { id: { not: id } }, data: { isDefault: false } })
  }

  const pd = await prisma.paymentDetail.update({
    where: { id },
    data: {
      bankName: body.bankName,
      accountNumber: body.accountNumber,
      accountName: body.accountName,
      isDefault: body.isDefault ?? false,
    },
  })

  return NextResponse.json(pd)
}

export async function DELETE(_req: NextRequest, { params }: Context) {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id: idStr } = await params
  const id = parseInt(idStr, 10)
  if (isNaN(id)) return NextResponse.json({ error: "ID tidak valid" }, { status: 400 })

  // Prevent deleting if there are invoices using this payment detail
  const invoiceCount = await prisma.invoice.count({ where: { paymentDetailId: id } })
  if (invoiceCount > 0) {
    return NextResponse.json(
      { error: `Tidak bisa dihapus. Ada ${invoiceCount} invoice yang menggunakan rekening ini.` },
      { status: 409 }
    )
  }

  await prisma.paymentDetail.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
