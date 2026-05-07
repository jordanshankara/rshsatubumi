import ArticleForm from "@/components/admin/ArticleForm";
import Link from "next/link";

export default function ArtikelBaruPage() {
  return (
    <div>
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/admin/artikel" className="hover:text-gray-700 transition">Artikel</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">Tulis Baru</span>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Tulis Artikel Baru</h1>
      <ArticleForm />
    </div>
  );
}
