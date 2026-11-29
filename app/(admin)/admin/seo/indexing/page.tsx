import type { Metadata } from "next";
import IndexingMonitor from "@/components/admin/IndexingMonitor";
import TechnicalSeoMonitor from "@/components/admin/TechnicalSeoMonitor";

export const metadata: Metadata = { title: "Indexing & Technical SEO" };

export default function IndexingPage() {
  return (
    <div className="space-y-8">
      <IndexingMonitor />
      <TechnicalSeoMonitor />
    </div>
  );
}
