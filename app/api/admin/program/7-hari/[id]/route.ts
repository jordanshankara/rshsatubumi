import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth"

interface Context { params: Promise<{ id: string }> }

export async function PUT(req: NextRequest, { params }: Context) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { id } = await params
  const body = await req.json()
  const { name, startDate, endDate, price, dpAmount, quota, isActive } = body

  const period = await prisma.programPeriod.update({
    where: { id: Number(id) },
    data: {
      ...(name !== undefined ? { name } : {}),
      ...(startDate !== undefined ? { startDate: new Date(startDate) } : {}),
      ...(endDate !== undefined ? { endDate: new Date(endDate) } : {}),
      ...(price !== undefined ? { price: Number(price) } : {}),
      ...(dpAmount !== undefined ? { dpAmount: Number(dpAmount) } : {}),
      ...(quota !== undefined ? { quota: Number(quota) } : {}),
      ...(isActive !== undefined ? { isActive } : {}),
    },
  })

  return NextResponse.json(period)
}

export async function DELETE(_req: NextRequest, { params }: Context) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { id } = await params

  // Check if period has registrations — soft delete (deactivate) instead
  const count = await prisma.registration.count({
    where: { programPeriodId: Number(id) },
  })

  if (count > 0) {
    // Has registrations — just deactivate
    await prisma.programPeriod.update({
      where: { id: Number(id) },
      data: { isActive: false },
    })
    return NextResponse.json({ deactivated: true })
  }

  await prisma.programPeriod.delete({ where: { id: Number(id) } })
  return NextResponse.json({ deleted: true })
}
