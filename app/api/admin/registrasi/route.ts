import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const status = searchParams.get("status") ?? undefined
  const periodId = searchParams.get("periodId") ? Number(searchParams.get("periodId")) : undefined
  const search = searchParams.get("search") ?? undefined

  const registrations = await prisma.registration.findMany({
    where: {
      ...(status ? { status: status as "PENDING_PAYMENT" | "CONFIRMED" | "CANCELLED" } : {}),
      ...(periodId ? { programPeriodId: periodId } : {}),
      ...(search
        ? {
            OR: [
              { fullName: { contains: search } },
              { whatsapp: { contains: search } },
              { registrationCode: { contains: search } },
            ],
          }
        : {}),
    },
    include: {
      programPeriod: { select: { id: true, name: true, startDate: true, endDate: true } },
    },
    orderBy: { submittedAt: "desc" },
  })

  return NextResponse.json(registrations)
}
