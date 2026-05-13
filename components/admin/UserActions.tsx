"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ConfirmModal from "@/components/admin/ConfirmModal";
import { useToast } from "@/components/admin/Toast";

interface Props {
  id: number;
}

export default function UserActions({ id }: Props) {
  const router = useRouter();
  const { showToast } = useToast();
  const [deleting, setDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    setShowConfirm(false);
    const res = await fetch(`/api/admin/pengguna/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Pengguna berhasil dihapus.", "success");
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      showToast(data.error ?? "Gagal menghapus pengguna.", "error");
      setDeleting(false);
    }
  }

  return (
    <>
      <div className="flex items-center justify-end gap-1">
        <Link
          href={`/admin/pengguna/${id}/edit`}
          className="p-1.5 text-gray-400 hover:text-[#2d6a4f] rounded transition"
          title="Edit"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        </Link>
        <button
          onClick={() => setShowConfirm(true)}
          disabled={deleting}
          className="p-1.5 text-gray-400 hover:text-red-500 rounded transition disabled:opacity-40"
          title="Hapus"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      <ConfirmModal
        open={showConfirm}
        title="Hapus Pengguna"
        message="Pengguna yang dihapus tidak dapat dipulihkan. Artikel yang dibuat pengguna ini akan tetap ada."
        confirmLabel="Ya, Hapus"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  );
}
