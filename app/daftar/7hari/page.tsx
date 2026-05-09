import type { Metadata } from "next"
import RegistrationForm from "@/components/program/RegistrationForm"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Pendaftaran Program 7 Hari | Rumah Sehat Holistik Satu Bumi",
  description: "Daftar program eksklusif 7 Hari Menuju Sehat Raga & Jiwa bersama Rumah Sehat Holistik Satu Bumi.",
}

export default function DaftarPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div
        className="relative py-16 px-4 text-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0a2e15 0%, #15803d 100%)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <Image src="/assets/env/env-1.jpeg" alt="" fill className="object-cover" />
        </div>
        <div className="relative max-w-2xl mx-auto">
          <span className="inline-block bg-white/10 text-green-200 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-4">
            Program Eksklusif
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            7 Hari Menuju Sehat Raga &amp; Jiwa
          </h1>
          <p className="text-green-200 text-base leading-relaxed">
            Mohon luangkan 3 menit untuk melengkapi data di bawah ini. Informasi Anda bersifat rahasia
            dan akan membantu tim ahli kami merancang pendekatan yang paling tepat untuk Anda.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <RegistrationForm />
        </div>
      </div>
    </div>
  )
}
