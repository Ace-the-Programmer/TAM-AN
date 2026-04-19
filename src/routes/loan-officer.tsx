import { createFileRoute } from "@tanstack/react-router";
import LoanOfficerDashboard from "@/components/Loan Officer/loan-officer";

export const Route = createFileRoute("/loan-officer")({
  component: LoanOfficerPage,
});

function LoanOfficerPage() {
  return <LoanOfficerDashboard />;
}
