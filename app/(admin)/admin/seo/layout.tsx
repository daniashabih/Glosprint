import DashboardShell from "@/components/admin/DashboardShell";
import { requireAdminSession } from "@/lib/admin/auth";

export default async function SeoDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdminSession();

  return (
    <DashboardShell
      user={{ email: session.email, name: session.name }}
      lastUpdated={null}
    >
      {children}
    </DashboardShell>
  );
}
