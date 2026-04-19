import { createFileRoute } from "@tanstack/react-router";
import BranchManagerDashboard from "@/components/Branch Manager/Branch-Manager";

export const Route = createFileRoute("/branch-manager")({
  component: BranchManagerPage,
});

function BranchManagerPage() {
  return <BranchManagerDashboard />;
}
