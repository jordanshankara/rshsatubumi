import { NextRequest, NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { calcTotal } from "@/lib/invoice"

interface Context {
  params: Promise<{ id: string }>
}

function serializeInvoice(inv: any) {
  return {
    ...inv,
    totalAmount: Number(inv.totalAmount),
    items: inv.items?.map((item: any) => ({
      ...item,
      price: Number(item.price),
      discount: Number(item.discount),
    })),
  }
}

export async function GET(_req: NextRequest, { params }: Context) {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id: idStr } = await params
  const id = parseInt(idStr, 10)
  if (isNaN(id)) return NextResponse.json({ error: "ID tidak valid" }, { status: 400 })

  const invoice = await prisma.invoice.findUnique({
    where: { id },
    include: { items: true, paymentDetail: true, author: { select: { id: true, name: true } } },
  })

  if (!invoice) return NextResponse.json({ error: "Invoice tidak ditemukan" }, { status: 404 })

  return NextResponse.json(serializeInvoice(invoice))
}

export async function PUT(req: NextRequest, { params }: Context) {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id: idStr } = await params
  const id = parseInt(idStr, 10)
  if (isNaN(id)) return NextResponse.json({ error: "ID tidak valid" }, { status: 400 })

  const sysCheck = await prisma.invoice.findUnique({ where: { id }, select: { isSystemGenerated: true } })
  if (!sysCheck) return NextResponse.json({ error: "Invoice tidak ditemukan" }, { status: 404 })
  if (sysCheck.isSystemGenerated) {
    return NextResponse.json({ error: "Invoice ini dikelola sistem dan tidak dapat diubah." }, { status: 403 })
  }

  const body = await req.json().catch(() => null)
  if (!body?.clientName || !body?.invoiceDate || !body?.items?.length) {
    return NextResponse.json({ error: "Nama klien, tanggal, dan item wajib diisi." }, { status: 400 })
  }

  const totalAmount = calcTotal(body.items)

  // Use transaction: delete old items → update invoice → insert new items
  const invoice = await prisma.$transaction(async (tx) => {
    await tx.invoiceItem.deleteMany({ where: { invoiceId: id } })

    return tx.invoice.update({
      where: { id },
      data: {
        clientName: body.clientName,
        invoiceDate: new Date(body.invoiceDate),
        paymentStatus: body.paymentStatus ?? "BELUM_LUNAS",
        totalAmount,
        notes: body.notes ?? null,
        paymentDetailId: body.paymentDetailId ?? null,
        items: {
          create: body.items.map((item: any) => ({
            description: item.description,
            quantity: item.quantity,
            price: item.price,
            discount: item.discount ?? 0,
          })),
        },
      },
      include: { items: true, paymentDetail: true },
    })
  })

  return NextResponse.json(serializeInvoice(invoice))
}

export async function DELETE(_req: NextRequest, { params }: Context) {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id: idStr } = await params
  const id = parseInt(idStr, 10)
  if (isNaN(id)) return NextResponse.json({ error: "ID tidak valid" }, { status: 400 })

  const sysCheck = await prisma.invoice.findUnique({ where: { id }, select: { isSystemGenerated: true } })
  if (!sysCheck) return NextResponse.json({ error: "Invoice tidak ditemukan" }, { status: 404 })
  if (sysCheck.isSystemGenerated) {
    return NextResponse.json({ error: "Invoice ini dikelola sistem dan tidak dapat dihapus." }, { status: 403 })
  }

  // Items cascade-delete via schema onDelete: Cascade
  await prisma.invoice.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
