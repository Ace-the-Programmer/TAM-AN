import { createFileRoute } from "@tanstack/react-router";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TAM-AN BMPC — Your Cooperative, Digitally Managed" },
      { name: "description", content: "Onboarding and KYC verification for Tam-an Banaue Multipurpose Cooperative members." },
      { property: "og:title", content: "TAM-AN BMPC — Your Cooperative, Digitally Managed" },
      { property: "og:description", content: "Onboarding and KYC verification for Tam-an Banaue Multipurpose Cooperative members." },
    ],
  }),
  component: Index,
});

function Index() {
  return <OnboardingFlow />;
}
