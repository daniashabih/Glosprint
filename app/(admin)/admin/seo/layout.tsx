import { requireAdminSession } from "@/lib/admin/auth";
import AdminShell from "@/components/admin/AdminShell";

export default async function SeoDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdminSession();

  return (
    <AdminShell currentPath="/admin/seo">
      {children}
    </AdminShell>
  );
}
