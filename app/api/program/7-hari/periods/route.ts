import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"

export async function GET() {
  const periods = await prisma.programPeriod.findMany({
    where: { isActive: true },
    orderBy: { startDate: "asc" },
    select: {
      id: true,
      name: true,
      startDate: true,
      endDate: true,
      price: true,
      dpAmount: true,
      quota: true,
      _count: { select: { registrations: { where: { status: { not: "CANCELLED" } } } } },
    },
  })

  const result = periods.map((p) => ({
    id: p.id,
    name: p.name,
    startDate: p.startDate,
    endDate: p.endDate,
    price: p.price,
    dpAmount: p.dpAmount,
    quota: p.quota,
    filled: p._count.registrations,
    available: p.quota - p._count.registrations,
  }))

  return NextResponse.json(result)
}
