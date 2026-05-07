import { NextRequest, NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import { prisma } from "@/lib/db"

export async function GET() {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const products = await prisma.invoiceProduct.findMany({
    where: { isActive: true },
    orderBy: [{ category: "asc" }, { name: "asc" }],
  })

  // Convert Decimal to number for JSON serialization
  const serialized = products.map((p) => ({ ...p, price: Number(p.price) }))
  return NextResponse.json(serialized)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await req.json().catch(() => null)
  if (!body?.name || body?.price == null) {
    return NextResponse.json({ error: "Nama produk dan harga wajib diisi." }, { status: 400 })
  }

  const product = await prisma.invoiceProduct.create({
    data: {
      name: body.name,
      description: body.description ?? null,
      price: body.price,
      category: body.category ?? null,
      isActive: body.isActive ?? true,
    },
  })

  return NextResponse.json({ ...product, price: Number(product.price) }, { status: 201 })
}
