import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"

export async function GET() {
  const authError = await requireAdmin()
  if (authError) return authError

  const periods = await prisma.programPeriod.findMany({
    orderBy: { startDate: "asc" },
    include: {
      _count: { select: { registrations: { where: { status: { not: "CANCELLED" } } } } },
    },
  })

  return NextResponse.json(
    periods.map((p) => ({ ...p, filled: p._count.registrations }))
  )
}

export async function POST(req: NextRequest) {
  const authError = await requireAdmin()
  if (authError) return authError

  const body = await req.json()
  const { name, startDate, endDate, price, dpAmount, quota, isActive } = body

  if (!name || !startDate || !endDate || price === undefined || dpAmount === undefined) {
    return NextResponse.json({ error: "Field tidak lengkap." }, { status: 400 })
  }

  // Input validation
  const priceNum = Number(price)
  const dpNum = Number(dpAmount)
  const quotaNum = Number(quota ?? 20)

  if (!isFinite(priceNum) || priceNum <= 0) {
    return NextResponse.json({ error: "Biaya program harus berupa angka positif." }, { status: 400 })
  }
  if (!isFinite(dpNum) || dpNum <= 0) {
    return NextResponse.json({ error: "DP harus berupa angka positif." }, { status: 400 })
  }
  if (!isFinite(quotaNum) || quotaNum < 1 || quotaNum > 1000) {
    return NextResponse.json({ error: "Kuota harus antara 1 dan 1000." }, { status: 400 })
  }

  const start = new Date(startDate)
  const end = new Date(endDate)
  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return NextResponse.json({ error: "Format tanggal tidak valid." }, { status: 400 })
  }
  if (end <= start) {
    return NextResponse.json({ error: "Tanggal selesai harus setelah tanggal mulai." }, { status: 400 })
  }

  const period = await prisma.programPeriod.create({
    data: {
      name: String(name).trim(),
      startDate: start,
      endDate: end,
      price: priceNum,
      dpAmount: dpNum,
      quota: quotaNum,
      isActive: isActive ?? true,
    },
  })

  return NextResponse.json(period, { status: 201 })
}
