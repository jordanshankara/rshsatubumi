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
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">Pendaftaran Berhasil!</h1>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          Data Anda telah kami terima. Tim kami akan segera menghubungi Anda untuk konfirmasi lebih lanjut.
        </p>

        {kode && (
          <div className="bg-green-50 border-2 border-green-200 rounded-xl p-5 mb-8">
            <p className="text-xs text-green-700 font-semibold tracking-widest uppercase mb-2">
              Kode Pendaftaran Anda
            </p>
            <p className="text-3xl font-bold text-green-700 tracking-widest">{kode}</p>
            <p className="text-xs text-gray-500 mt-2">Simpan kode ini sebagai referensi pendaftaran Anda.</p>
          </div>
        )}

        <Link href="/"
          className="inline-block w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold transition-colors">
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  )
}
