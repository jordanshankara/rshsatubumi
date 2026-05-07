"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
  userId?: number;
  initial?: {
    name: string;
    username: string;
    role: "ADMIN" | "EDITOR";
  };
}

const DEFAULT = { name: "", username: "", role: "EDITOR" as const, password: "" };

export default function UserForm({ userId, initial }: Props) {
  const router = useRouter();
  const [form, setForm] = useState({ ...(initial ?? DEFAULT), password: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function set(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.username.trim()) { setError("Nama dan username wajib diisi."); return; }
    if (!userId && !form.password) { setError("Password wajib diisi untuk pengguna baru."); return; }
    setError("");
    setSaving(true);

    const url = userId ? `/api/admin/pengguna/${userId}` : "/api/admin/pengguna";
    const method = userId ? "PUT" : "POST";

    const payload: Record<string, string> = {
      name: form.name,
      username: form.username,
      role: form.role,
    };
    if (form.password) payload.password = form.password;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Terjadi kesalahan."); return; }
      router.push("/admin/pengguna");
      router.refresh();
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md space-y-5">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Nama Lengkap <span className="text-red-500">*</span></label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="Nama lengkap"
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2d6a4f] focus:border-transparent transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Username <span className="text-red-500">*</span></label>
        <input
          type="text"
          value={form.username}
          onChange={(e) => set("username", e.target.value)}
          placeholder="username"
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2d6a4f] focus:border-transparent transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Password {userId && <span className="text-gray-400 font-normal">(kosongkan jika tidak diubah)</span>}
          {!userId && <span className="text-red-500">*</span>}
        </label>
        <input
          type="password"
          value={form.password}
          onChange={(e) => set("password", e.target.value)}
          placeholder="••••••••"
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2d6a4f] focus:border-transparent transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Role</label>
        <select
          value={form.role}
          onChange={(e) => set("role", e.target.value)}
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2d6a4f] focus:border-transparent transition bg-white"
        >
          <option value="EDITOR">Editor</option>
          <option value="ADMIN">Administrator</option>
        </select>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-[#2d6a4f] hover:bg-[#245a42] text-white text-sm font-medium px-5 py-2.5 rounded-lg transition disabled:opacity-60"
        >
          {saving ? "Menyimpan..." : userId ? "Simpan Perubahan" : "Tambah Pengguna"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="text-sm text-gray-500 hover:text-gray-700 transition"
        >
          Batal
        </button>
      </div>
    </form>
  );
}
