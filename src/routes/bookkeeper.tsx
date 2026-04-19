import { createFileRoute } from "@tanstack/react-router";
import BookkeeperDashboard from "@/components/book keeper/bookkeeper";

export const Route = createFileRoute("/bookkeeper")({
  component: BookkeeperPage,
});

function BookkeeperPage() {
  return <BookkeeperDashboard />;
}
