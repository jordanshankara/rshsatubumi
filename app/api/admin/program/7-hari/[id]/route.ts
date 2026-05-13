import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"

interface Context { params: Promise<{ id: string }> }

export async function PUT(req: NextRequest, { params }: Context) {
  const authError = await requireAdmin()
  if (authError) return authError

  const { id } = await params
  const body = await req.json()
  const { name, startDate, endDate, price, dpAmount, quota, isActive } = body

  // Input validation for numeric fields
  if (price !== undefined && (!isFinite(Number(price)) || Number(price) <= 0)) {
    return NextResponse.json({ error: "Biaya program harus berupa angka positif." }, { status: 400 })
  }
  if (dpAmount !== undefined && (!isFinite(Number(dpAmount)) || Number(dpAmount) <= 0)) {
    return NextResponse.json({ error: "DP harus berupa angka positif." }, { status: 400 })
  }
  if (quota !== undefined && (!isFinite(Number(quota)) || Number(quota) < 1 || Number(quota) > 1000)) {
    return NextResponse.json({ error: "Kuota harus antara 1 dan 1000." }, { status: 400 })
  }

  // Date validation
  const start = startDate !== undefined ? new Date(startDate) : null
  const end = endDate !== undefined ? new Date(endDate) : null
  if (start && isNaN(start.getTime())) {
    return NextResponse.json({ error: "Tanggal mulai tidak valid." }, { status: 400 })
  }
  if (end && isNaN(end.getTime())) {
    return NextResponse.json({ error: "Tanggal selesai tidak valid." }, { status: 400 })
  }

  const period = await prisma.programPeriod.update({
    where: { id: Number(id) },
    data: {
      ...(name !== undefined ? { name: String(name).trim() } : {}),
      ...(start ? { startDate: start } : {}),
      ...(end ? { endDate: end } : {}),
      ...(price !== undefined ? { price: Number(price) } : {}),
      ...(dpAmount !== undefined ? { dpAmount: Number(dpAmount) } : {}),
      ...(quota !== undefined ? { quota: Number(quota) } : {}),
      ...(isActive !== undefined ? { isActive: Boolean(isActive) } : {}),
    },
  })

  return NextResponse.json(period)
}

export async function DELETE(_req: NextRequest, { params }: Context) {
  const authError = await requireAdmin()
  if (authError) return authError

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
