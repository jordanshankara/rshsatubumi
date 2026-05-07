"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import ConfirmModal from "@/components/admin/ConfirmModal"

interface Props {
  invoiceId: number
  invoiceNumber: string
}

export default function InvoiceActions({ invoiceId, invoiceNumber }: Props) {
  const router = useRouter()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    setDeleting(true)
    try {
      const res = await fetch(`/api/admin/invoice/${invoiceId}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Gagal menghapus")
      router.push("/admin/invoice")
      router.refresh()
    } catch {
      alert("Gagal menghapus invoice. Coba lagi.")
    } finally {
      setDeleting(false)
      setConfirmOpen(false)
    }
  }

  return (
    <>
      <button
        onClick={() => router.push(`/admin/invoice/${invoiceId}/edit`)}
        className="flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:border-gray-300 transition"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
        Edit
      </button>

      <button
        onClick={() => setConfirmOpen(true)}
        className="flex items-center gap-2 px-4 py-2 border border-red-200 text-red-600 text-sm font-medium rounded-xl hover:bg-red-50 transition"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4h6v3M3 7h18" />
        </svg>
        Hapus
      </button>

      <ConfirmModal
        open={confirmOpen}
        title="Hapus Invoice"
        message={`Invoice ${invoiceNumber} akan dihapus secara permanen beserta semua itemnya. Tindakan ini tidak bisa dibatalkan.`}
        confirmLabel={deleting ? "Menghapus..." : "Ya, Hapus"}
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  )
}
