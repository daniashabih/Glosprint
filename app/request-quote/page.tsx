import { Metadata } from "next";
import { redirect } from "next/navigation";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Redirecting...",
  noIndex: true,
});

export default function RequestQuoteRedirectPage() {
  redirect("/request-a-quote");
}
