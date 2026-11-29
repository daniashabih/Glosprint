import type { Metadata } from "next";
import PageSpeedMonitor from "@/components/admin/PageSpeedMonitor";

export const metadata: Metadata = { title: "PageSpeed & Core Web Vitals" };

export default function PageSpeedPage() {
  return <PageSpeedMonitor />;
}
