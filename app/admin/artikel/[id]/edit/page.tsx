import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import ArticleForm from "@/components/admin/ArticleForm";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditArtikelPage({ params }: Props) {
  const { id } = await params;
  const article = await prisma.article.findUnique({
    where: { id: Number(id) },
    include: { categories: { select: { id: true, name: true } } },
  });
  if (!article) notFound();

  return (
    <div>
      <ArticleForm
        articleId={article.id}
        initial={{
          title: article.title,
          slug: article.slug,
          excerpt: article.excerpt,
          content: article.content,
          coverImage: article.coverImage ?? "",
          categories: article.categories,
          status: article.status,
        }}
      />
    </div>
  );
}
