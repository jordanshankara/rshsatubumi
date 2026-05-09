import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Pendaftaran Berhasil | Rumah Sehat Holistik Satu Bumi",
}

interface Props {
  searchParams: Promise<{ kode?: string }>
}

export default async function SuksesPage({ searchParams }: Props) {
  const { kode } = await searchParams

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-10 text-center">
        {/* Icon */}
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">Pendaftaran Diterima!</h1>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          Terima kasih telah mendaftar. Data Anda telah kami terima dan tim kami sedang memprosesnya.
        </p>

        {/* Nomor referensi */}
        {kode && (
          <div className="bg-green-50 border-2 border-green-200 rounded-xl p-5 mb-8">
            <p className="text-xs text-green-700 font-semibold tracking-widest uppercase mb-2">
              Nomor Referensi Pendaftaran
            </p>
            <p className="text-3xl font-bold text-green-700 tracking-widest">{kode}</p>
            <p className="text-xs text-gray-500 mt-2">Simpan nomor ini sebagai bukti pendaftaran Anda.</p>
          </div>
        )}

        {/* Langkah selanjutnya */}
        <div className="bg-gray-50 rounded-xl p-5 text-left mb-8 space-y-3">
          <p className="text-sm font-semibold text-gray-700 mb-3">Langkah Selanjutnya:</p>
          <Step n={1} text="Lakukan transfer DP 50% ke BCA 5050096370 a.n. SITI ROHMAH" />
          <Step n={2} text="Kirimkan bukti transfer via WhatsApp ke 0816-677-225" />
          <Step n={3} text="Tim kami akan mengirimkan konfirmasi dan informasi program kepada Anda" />
        </div>

        <Link href="/"
          className="inline-block w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold transition-colors">
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  )
}

function Step({ n, text }: { n: number; text: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="w-6 h-6 rounded-full bg-green-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
        {n}
      </span>
      <p className="text-sm text-gray-600">{text}</p>
    </div>
  )
}
