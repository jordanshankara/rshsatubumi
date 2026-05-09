import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth"

export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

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
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body = await req.json()
  const { name, startDate, endDate, price, dpAmount, quota, isActive } = body

  if (!name || !startDate || !endDate || !price || !dpAmount) {
    return NextResponse.json({ error: "Field tidak lengkap." }, { status: 400 })
  }

  const period = await prisma.programPeriod.create({
    data: {
      name,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      price: Number(price),
      dpAmount: Number(dpAmount),
      quota: Number(quota ?? 20),
      isActive: isActive ?? true,
    },
  })

  return NextResponse.json(period, { status: 201 })
}
