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
  if (!body?.name || body?.price == null) {
    return NextResponse.json({ error: "Nama produk dan harga wajib diisi." }, { status: 400 })
  }

  const product = await prisma.invoiceProduct.update({
    where: { id },
    data: {
      name: body.name,
      description: body.description ?? null,
      price: body.price,
      category: body.category ?? null,
      isActive: body.isActive ?? true,
    },
  })

  return NextResponse.json({ ...product, price: Number(product.price) })
}

export async function DELETE(_req: NextRequest, { params }: Context) {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id: idStr } = await params
  const id = parseInt(idStr, 10)
  if (isNaN(id)) return NextResponse.json({ error: "ID tidak valid" }, { status: 400 })

  // Soft delete — set isActive = false to keep history intact
  await prisma.invoiceProduct.update({ where: { id }, data: { isActive: false } })
  return NextResponse.json({ success: true })
}
