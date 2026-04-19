import { createFileRoute } from "@tanstack/react-router";
import SAODashboard from "@/components/SAO/SAO";

export const Route = createFileRoute("/sao")({
  component: SAOPage,
});

function SAOPage() {
  return <SAODashboard />;
}
