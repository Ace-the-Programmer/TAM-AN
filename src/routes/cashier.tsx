import { createFileRoute } from "@tanstack/react-router";
import CashierDashboard from "@/components/Cashier/Cashier";

export const Route = createFileRoute("/cashier")({
  component: CashierPage,
});

function CashierPage() {
  return <CashierDashboard />;
}
