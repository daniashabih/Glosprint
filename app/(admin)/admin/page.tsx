import { redirect } from "next/navigation";
import { ADMIN_HOME } from "@/lib/admin/config";

export default function AdminIndexPage() {
  redirect(ADMIN_HOME);
}
