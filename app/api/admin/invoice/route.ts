import { NextRequest, NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { generateInvoiceNumber, calcTotal } from "@/lib/invoice"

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

export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const search = searchParams.get("search") ?? ""
  const status = searchParams.get("status") ?? ""
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10))
  const pageSize = 20

  const where: any = {}
  if (search) {
    where.OR = [
      { invoiceNumber: { contains: search } },
      { clientName: { contains: search } },
    ]
  }
  if (status === "LUNAS" || status === "BELUM_LUNAS") {
    where.paymentStatus = status
  }

  const [invoices, total] = await Promise.all([
    prisma.invoice.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: { paymentDetail: true },
    }),
    prisma.invoice.count({ where }),
  ])

  return NextResponse.json({
    invoices: invoices.map(serializeInvoice),
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  })
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await req.json().catch(() => null)
  if (!body?.clientName || !body?.invoiceDate || !body?.items?.length) {
    return NextResponse.json({ error: "Nama klien, tanggal, dan item wajib diisi." }, { status: 400 })
  }

  const invoiceNumber = await generateInvoiceNumber()
  const totalAmount = calcTotal(body.items)

  const invoice = await prisma.invoice.create({
    data: {
      invoiceNumber,
      clientName: body.clientName,
      invoiceDate: new Date(body.invoiceDate),
      paymentStatus: body.paymentStatus ?? "BELUM_LUNAS",
      totalAmount,
      notes: body.notes ?? null,
      authorId: session.id,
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

  return NextResponse.json(serializeInvoice(invoice), { status: 201 })
}
