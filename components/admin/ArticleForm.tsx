"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import CategoryPicker from "./CategoryPicker";
import ImageUploader from "./ImageUploader";
import ConfirmModal from "./ConfirmModal";
import { slugify } from "@/lib/slugify";

const ArticleEditor = dynamic(() => import("./ArticleEditor"), { ssr: false });

interface Category {
  id: number;
  name: string;
}

interface Props {
  articleId?: number;
  initial?: {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string;
    categories: Category[];
    status: "DRAFT" | "PUBLISHED";
  };
}

const DEFAULT = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage: "",
  categories: [] as Category[],
  status: "DRAFT" as const,
};

// Validation rules for publishing
function validateForPublish(form: NonNullable<Props["initial"]>) {
  const missing: string[] = [];
  if (!form.title.trim()) missing.push("Judul");
  if (!form.slug.trim()) missing.push("Slug");
  if (!form.coverImage) missing.push("Gambar sampul");
  if (!form.excerpt.trim()) missing.push("Ringkasan");
  if (form.categories.length === 0) missing.push("Kategori");
  if (!form.content.trim() || form.content === "<p></p>") missing.push("Konten");
  return missing;
}

export default function ArticleForm({ articleId, initial }: Props) {
  const router = useRouter();
  const [form, setForm] = useState<NonNullable<Props["initial"]>>(initial ?? DEFAULT);
  const [slugEdited, setSlugEdited] = useState(!!articleId);
  const [saving, setSaving] = useState<"draft" | "publish" | null>(null);
  const [error, setError] = useState("");
  const [missingModal, setMissingModal] = useState<string[]>([]);
  const [isDirty, setIsDirty] = useState(false);

  // Auto-generate slug from title for new articles
  useEffect(() => {
    if (!slugEdited && !articleId) {
      setForm((f) => ({ ...f, slug: slugify(f.title) }));
    }
  }, [form.title, slugEdited, articleId]);

  // Warn before navigating away with unsaved changes
  useEffect(() => {
    if (!isDirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [isDirty]);

  function set<K extends keyof typeof form>(field: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [field]: value }));
    setIsDirty(true);
  }

  async function submit(status: "DRAFT" | "PUBLISHED") {
    // For publishing: validate all required fields
    if (status === "PUBLISHED") {
      const missing = validateForPublish(form);
      if (missing.length > 0) {
        setMissingModal(missing);
        return;
      }
    }

    // For draft: only title required
    if (!form.title.trim()) { setError("Judul tidak boleh kosong."); return; }

    setError("");
    setSaving(status === "PUBLISHED" ? "publish" : "draft");

    const url = articleId ? `/api/admin/artikel/${articleId}` : "/api/admin/artikel";
    const method = articleId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          slug: form.slug,
          excerpt: form.excerpt,
          content: form.content,
          coverImage: form.coverImage,
          categoryIds: form.categories.map((c) => c.id),
          status,
        }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Terjadi kesalahan."); return; }
      setIsDirty(false); // clear dirty flag before navigation
      router.push("/admin/artikel");
      router.refresh();
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setSaving(null);
    }
  }

  const isPublished = (initial?.status ?? "DRAFT") === "PUBLISHED";

  // Completeness indicator for sidebar
  const requiredFields = [
    { label: "Judul", ok: !!form.title.trim() },
    { label: "Gambar", ok: !!form.coverImage },
    { label: "Kategori", ok: form.categories.length > 0 },
    { label: "Ringkasan", ok: !!form.excerpt.trim() },
    { label: "Konten", ok: !!form.content.trim() && form.content !== "<p></p>" },
  ];
  const completedCount = requiredFields.filter((f) => f.ok).length;
  const allComplete = completedCount === requiredFields.length;

  return (
    <div className="flex flex-col min-h-full">
      {/* Top bar */}
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/artikel" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali ke Daftar Artikel
        </Link>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
          {error}
        </div>
      )}

      <div className="flex gap-6 items-start">
        {/* ── Left: Editor ── */}
        <div className="flex-1 min-w-0 space-y-4">
          {/* Title */}
          <input
            type="text"
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="Judul artikel..."
            className="w-full text-2xl font-bold text-gray-900 placeholder-gray-300 bg-transparent border-0 border-b-2 border-gray-200 focus:border-[#2d6a4f] focus:outline-none pb-2 transition"
          />

          {/* Slug */}
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span className="flex-shrink-0">slug:</span>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => { setSlugEdited(true); set("slug", slugify(e.target.value)); }}
              className="flex-1 font-mono bg-gray-50 border border-gray-200 rounded px-2 py-1 text-xs text-gray-600 focus:outline-none focus:ring-1 focus:ring-[#2d6a4f]"
            />
          </div>

          {/* Editor */}
          <ArticleEditor content={form.content} onChange={(html) => set("content", html)} />
        </div>

        {/* ── Right: Sidebar ── */}
        <div className="w-64 flex-shrink-0 space-y-4">

          {/* Cover Image */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Gambar Sampul <span className="text-red-400">*</span>
            </p>
            <ImageUploader
              value={form.coverImage}
              onChange={(url) => set("coverImage", url)}
            />
          </div>

          {/* Status + completeness */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Status</p>
            <div className="flex items-center gap-2 mb-3">
              <span className={`w-2 h-2 rounded-full ${form.status === "PUBLISHED" ? "bg-green-500" : "bg-yellow-400"}`} />
              <span className="text-sm font-medium text-gray-700">
                {form.status === "PUBLISHED" ? "Dipublikasikan" : "Draft"}
              </span>
            </div>
            {/* Completeness */}
            <div className="space-y-1.5 pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-400 mb-1.5">
                Kelengkapan: <span className={`font-semibold ${allComplete ? "text-green-600" : "text-gray-600"}`}>{completedCount}/{requiredFields.length}</span>
              </p>
              {requiredFields.map((f) => (
                <div key={f.label} className="flex items-center gap-1.5">
                  <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0 ${f.ok ? "bg-green-500" : "bg-gray-200"}`}>
                    {f.ok && (
                      <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </span>
                  <span className={`text-xs ${f.ok ? "text-gray-500" : "text-gray-400"}`}>{f.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Kategori <span className="text-red-400">*</span>
            </p>
            <CategoryPicker
              selected={form.categories}
              onChange={(cats) => set("categories", cats)}
            />
          </div>

          {/* Excerpt */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Ringkasan <span className="text-red-400">*</span>
            </p>
            <textarea
              value={form.excerpt}
              onChange={(e) => set("excerpt", e.target.value)}
              placeholder="Deskripsi singkat untuk preview..."
              rows={3}
              className="w-full px-0 py-0 border-0 text-sm text-gray-700 placeholder-gray-300 resize-none focus:outline-none bg-transparent"
            />
          </div>

          {/* Actions */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-2">
            <button
              type="button"
              onClick={() => submit("PUBLISHED")}
              disabled={!!saving}
              className="w-full bg-[#2d6a4f] hover:bg-[#245a42] text-white text-sm font-medium py-2.5 rounded-lg transition disabled:opacity-60"
            >
              {saving === "publish"
                ? "Mempublikasikan..."
                : isPublished && !!articleId ? "Perbarui" : "Publikasikan"}
            </button>
            <button
              type="button"
              onClick={() => submit("DRAFT")}
              disabled={!!saving}
              className="w-full bg-white border border-gray-300 hover:border-gray-400 text-gray-700 text-sm font-medium py-2.5 rounded-lg transition disabled:opacity-60"
            >
              {saving === "draft" ? "Menyimpan..." : "Simpan Draft"}
            </button>
          </div>
        </div>
      </div>

      {/* Missing fields modal */}
      <ConfirmModal
        open={missingModal.length > 0}
        variant="warning"
        title="Artikel belum lengkap"
        message={`Lengkapi dulu sebelum publikasi:\n${missingModal.map((f) => `• ${f}`).join("\n")}`}
        confirmLabel="Simpan sebagai Draft"
        cancelLabel="Kembali & Lengkapi"
        onConfirm={() => { setMissingModal([]); submit("DRAFT"); }}
        onCancel={() => setMissingModal([])}
      />
    </div>
  );
}
