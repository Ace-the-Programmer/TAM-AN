import { createFileRoute } from "@tanstack/react-router";
import { DashboardHome } from "@/components/dashboard/DashboardHome";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — TAM-AN BMPC" },
      { name: "description", content: "Your TAM-AN BMPC member dashboard." },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  return <DashboardHome />;
}
