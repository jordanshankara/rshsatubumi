import UserForm from "@/components/admin/UserForm";
import Link from "next/link";

export default function PenggunaBaruPage() {
  return (
    <div>
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/admin/pengguna" className="hover:text-gray-700 transition">Pengguna</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">Tambah Baru</span>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Tambah Pengguna</h1>
      <UserForm />
    </div>
  );
}
