import { redirect } from "next/navigation";

import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { createClient } from "@/lib/supabase/server";
import { hasEnvVars } from "@/lib/utils";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!hasEnvVars) {
    redirect("/auth/login");
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return (
    <div className="grid min-h-screen md:grid-cols-[280px_1fr]">
      <DashboardSidebar />
      <main className="px-5 py-8 md:px-8">{children}</main>
    </div>
  );
}
