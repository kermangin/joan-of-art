import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { StatusBadge } from "@/components/dashboard/status-badge";

export default function BillingPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <DashboardCard title="Billing and subscription" eyebrow="Stripe later">
        <StatusBadge>Not connected yet</StatusBadge>
        <p className="mt-5 leading-7 text-muted-foreground">
          Billing stays visible in the portal architecture, but Stripe is intentionally
          deferred. Later this page can show Cocoon payment records, Winged invoices,
          In Full Flight subscription status, and a billing portal link.
        </p>
      </DashboardCard>
    </div>
  );
}
