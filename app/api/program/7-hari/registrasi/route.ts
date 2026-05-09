import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { generateRegistrationCode, buildEmailHtml, type RegistrationEmailData } from "@/lib/registration"
import { sendEmail } from "@/lib/email"
import { appendRegistration } from "@/lib/sheets"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const {
      fullName,
      birthDate,
      occupation,
      whatsapp,
      address,
      heightWeight,
      programPeriodId,
      healthComplaints,
      clinicalDetails,
      emotionState,
      foodAllergies,
      treatmentHistory,
      currentMeds,
      confidenceLevel,
      turnstileToken,
    } = body

    if (!fullName || !birthDate || !occupation || !whatsapp || !address ||
        !heightWeight || !programPeriodId || !clinicalDetails || !emotionState ||
        !foodAllergies || !treatmentHistory || !currentMeds || !confidenceLevel) {
      return NextResponse.json({ error: "Semua field wajib diisi." }, { status: 400 })
    }

    // Verify Turnstile token
    if (!turnstileToken) {
      return NextResponse.json({ error: "Verifikasi CAPTCHA diperlukan." }, { status: 400 })
    }
    const tsRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: process.env.TURNSTILE_SECRET_KEY,
        response: turnstileToken,
      }),
    })
    const tsData = await tsRes.json()
    if (!tsData.success) {
      return NextResponse.json({ error: "Verifikasi CAPTCHA gagal. Silakan coba lagi." }, { status: 400 })
    }

    // Check period exists and has quota
    const period = await prisma.programPeriod.findUnique({
      where: { id: Number(programPeriodId), isActive: true },
      include: {
        _count: { select: { registrations: { where: { status: { not: "CANCELLED" } } } } },
      },
    })

    if (!period) {
      return NextResponse.json({ error: "Periode program tidak ditemukan." }, { status: 404 })
    }

    if (period._count.registrations >= period.quota) {
      return NextResponse.json({ error: "Maaf, kuota untuk periode ini sudah penuh." }, { status: 409 })
    }

    // Validate health complaints
    if (!Array.isArray(healthComplaints) || healthComplaints.length === 0) {
      return NextResponse.json({ error: "Pilih minimal 1 keluhan kesehatan." }, { status: 400 })
    }

    // Prevent duplicate registration (same WA + same period + not cancelled)
    const duplicate = await prisma.registration.findFirst({
      where: {
        whatsapp,
        programPeriodId: Number(programPeriodId),
        status: { not: "CANCELLED" },
      },
    })
    if (duplicate) {
      return NextResponse.json(
        { error: "Nomor WhatsApp ini sudah terdaftar untuk periode yang sama." },
        { status: 409 }
      )
    }

    // Generate unique registration code server-side
    const code = await generateRegistrationCode()

    // Save to DB
    const registration = await prisma.registration.create({
      data: {
        registrationCode: code,
        fullName,
        birthDate: new Date(birthDate),
        occupation,
        whatsapp,
        address,
        heightWeight,
        programPeriodId: Number(programPeriodId),
        healthComplaints: JSON.stringify(Array.isArray(healthComplaints) ? healthComplaints : []),
        clinicalDetails,
        emotionState,
        foodAllergies,
        treatmentHistory,
        currentMeds,
        confidenceLevel: Number(confidenceLevel),
      },
    })

    const emailData: RegistrationEmailData = {
      registrationCode: code,
      fullName,
      birthDate,
      occupation,
      whatsapp,
      address,
      heightWeight,
      programPeriodName: period.name,
      programStartDate: period.startDate.toISOString(),
      programEndDate: period.endDate.toISOString(),
      price: period.price,
      dpAmount: period.dpAmount,
      healthComplaints: Array.isArray(healthComplaints) ? healthComplaints : [],
      clinicalDetails,
      emotionState,
      foodAllergies,
      treatmentHistory,
      currentMeds,
      confidenceLevel: Number(confidenceLevel),
      submittedAt: registration.submittedAt.toISOString(),
    }

    // Read CS emails from DB settings (fallback to env)
    let emailSent = false
    try {
      const setting = await prisma.siteSetting.findUnique({ where: { key: "notification_emails" } })
      const rawEmails = setting?.value ?? process.env.EMAIL_CS ?? ""
      const recipients = rawEmails.split(",").map((e) => e.trim()).filter(Boolean)

      const subject = `[Pendaftaran] ${code} — ${fullName} — ${period.name}`
      const html = buildEmailHtml(emailData)
      await Promise.all(recipients.map((to) => sendEmail({ to, subject, html })))
      emailSent = true
    } catch (err) {
      console.error("Email failed:", err)
    }

    // Append to Google Sheets (non-blocking)
    let sheetsRowId: string | null = null
    try {
      sheetsRowId = await appendRegistration(emailData)
    } catch (err) {
      console.error("Sheets failed:", err)
    }

    await prisma.registration.update({
      where: { id: registration.id },
      data: { emailSent, sheetsRowId },
    })

    return NextResponse.json({
      success: true,
      registrationCode: code,
      periodName: period.name,
      dpAmount: period.dpAmount,
    })
  } catch (err) {
    console.error("Registration error:", err)
    return NextResponse.json({ error: "Terjadi kesalahan. Silakan coba lagi." }, { status: 500 })
  }
}
