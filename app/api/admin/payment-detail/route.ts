import { NextRequest, NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import { prisma } from "@/lib/db"

export async function GET() {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const paymentDetails = await prisma.paymentDetail.findMany({
    orderBy: [{ isDefault: "desc" }, { createdAt: "asc" }],
  })

  return NextResponse.json(paymentDetails)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await req.json().catch(() => null)
  if (!body?.bankName || !body?.accountNumber || !body?.accountName) {
    return NextResponse.json({ error: "Nama bank, nomor rekening, dan nama pemilik wajib diisi." }, { status: 400 })
  }

  // If this is set as default, unset all others first
  if (body.isDefault) {
    await prisma.paymentDetail.updateMany({ data: { isDefault: false } })
  }

  const pd = await prisma.paymentDetail.create({
    data: {
      bankName: body.bankName,
      accountNumber: body.accountNumber,
      accountName: body.accountName,
      isDefault: body.isDefault ?? false,
    },
  })

  return NextResponse.json(pd, { status: 201 })
}
