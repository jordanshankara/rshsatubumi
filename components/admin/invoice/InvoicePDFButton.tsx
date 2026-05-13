"use client"

import { useState } from "react"
import type { InvoicePreviewData } from "./InvoicePreview"

interface Props {
  invoice: InvoicePreviewData
}

export default function InvoicePDFButton({ invoice }: Props) {
  const [loading, setLoading] = useState(false)

  async function handleDownload() {
    setLoading(true)
    try {
      // Build absolute logo URL — react-pdf needs full URL when running in browser
      const logoUrl = `${window.location.origin}/assets/logo/logo-rec-white.png`

      // Dynamically import heavy PDF libs only on click
      const [{ pdf }, { default: InvoicePDF }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./InvoicePDF"),
      ])

      const blob = await pdf(<InvoicePDF invoice={invoice} logoUrl={logoUrl} />).toBlob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      const suffix = invoice.filenameSuffix ? `-${invoice.filenameSuffix}` : ""
      a.download = `${invoice.invoiceNumber}${suffix}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      console.error("PDF generation error:", err)
      alert("Gagal membuat PDF. Silakan coba lagi.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-xl hover:bg-red-700 disabled:opacity-50 transition"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h4a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      </svg>
      {loading ? "Membuat PDF..." : "Unduh PDF"}
    </button>
  )
}
