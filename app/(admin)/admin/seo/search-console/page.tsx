import type { Metadata } from "next";
import SearchConsoleDashboard from "@/components/admin/SearchConsoleDashboard";
import { requireAdminSession } from "@/lib/admin/auth";

export const metadata: Metadata = {
  title: "Google Search Console",
  robots: { index: false, follow: false, nocache: true },
};

export default async function SearchConsolePage() {
  await requireAdminSession();
  return <SearchConsoleDashboard />;
}
