import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import UserForm from "@/components/admin/UserForm";
import Link from "next/link";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditPenggunaPage({ params }: Props) {
  const { id } = await params;
  const user = await prisma.user.findUnique({
    where: { id: Number(id) },
    select: { id: true, name: true, username: true, role: true },
  });
  if (!user) notFound();

  return (
    <div>
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/admin/pengguna" className="hover:text-gray-700 transition">Pengguna</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">{user.name}</span>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Pengguna</h1>
      <UserForm
        userId={user.id}
        initial={{ name: user.name, username: user.username, role: user.role }}
      />
    </div>
  );
}
