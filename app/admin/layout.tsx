import { getSession } from "@/lib/auth";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { ToastProvider } from "@/components/admin/Toast";

export const metadata = { title: "Admin — RSH Satu Bumi" };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  // Login page: no sidebar, proxy.ts handles auth redirect
  if (!session) return <>{children}</>;

  return (
    <ToastProvider>
      <div className="flex min-h-screen bg-gray-50">
        <AdminSidebar role={session.role} name={session.name} />
        <main className="flex-1 min-w-0 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </ToastProvider>
  );
}
