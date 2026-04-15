import { useState } from "react";
import {
  Home,
  Clock,
  MessageCircle,
  MoreHorizontal,
  CreditCard,
  User,
  Landmark,
  ChevronRight,
  AlertTriangle,
  ShieldX,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DashboardHistory } from "./DashboardHistory";
import { DashboardChat } from "./DashboardChat";
import { DashboardMore } from "./DashboardMore";

type Tab = "home" | "history" | "chat" | "more";

const navItems: { icon: typeof Home; label: string; tab: Tab }[] = [
  { icon: Home, label: "Home", tab: "home" },
  { icon: Clock, label: "History", tab: "history" },
  { icon: MessageCircle, label: "Chat", tab: "chat" },
  { icon: MoreHorizontal, label: "More", tab: "more" },
];

const steps = [
  "Submit your membership application",
  "Complete the Pre-Membership Education Seminar",
  "Pay initial fees and share capital",
  "Get approved by the Board of Directors",
];

export function DashboardHome() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [showLoanError, setShowLoanError] = useState(false);

  if (showLoanError) {
    return <LoanErrorState onBack={() => setShowLoanError(false)} />;
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 border-r border-border flex-col bg-card">
        <div className="p-6 flex items-center gap-3 border-b border-border">
          <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center">
            <Landmark className="w-5 h-5 text-brand-foreground" />
          </div>
          <span className="font-bold text-foreground">TAM-AN BMPC</span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.tab)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === item.tab
                  ? "bg-brand-light text-brand"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card">
          <div>
            <p className="text-sm text-muted-foreground">Good day, Hello</p>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-foreground">Member</h1>
              <Badge className="bg-brand-light text-brand border-0 text-[10px] font-semibold px-2 py-0.5">
                Associate Member
              </Badge>
            </div>
          </div>
          <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <User className="w-5 h-5 text-muted-foreground" />
          </button>
        </header>

        {/* Tab content */}
        {activeTab === "home" && (
          <main className="flex-1 p-6 lg:p-8 max-w-3xl mx-auto w-full space-y-6">
            {/* Credit Limit Card */}
            <div className="rounded-2xl bg-gradient-to-br from-brand to-[oklch(0.55_0.22_280)] p-6 text-brand-foreground relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-brand-foreground/5 -translate-y-10 translate-x-10" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-1">
                  <CreditCard className="w-4 h-4 opacity-80" />
                  <p className="text-sm opacity-80">Pre-approved Credit Limit</p>
                </div>
                <p className="text-4xl font-extrabold tracking-tight">₱15,000</p>
              </div>
            </div>

            {/* Steps Card */}
            <div className="border border-border rounded-2xl bg-card p-6 space-y-5">
              <h2 className="text-lg font-bold text-foreground">Apply in 4 easy steps</h2>
              <ol className="space-y-3">
                {steps.map((s, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-brand-light text-brand text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-sm text-foreground">{s}</span>
                  </li>
                ))}
              </ol>
              <Button variant="outline" className="rounded-full gap-2" size="sm">
                <BookOpen className="w-4 h-4" />
                Read the FAQ
                <ChevronRight className="w-3 h-3" />
              </Button>
            </div>

            {/* Apply Button */}
            <Button variant="brand" size="xl" className="w-full" onClick={() => setShowLoanError(true)}>
              Apply
            </Button>
          </main>
        )}

        {activeTab === "history" && <DashboardHistory />}
        {activeTab === "chat" && <DashboardChat />}
        {activeTab === "more" && <DashboardMore />}
      </div>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 border-t border-border bg-card flex justify-around py-2 z-50">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setActiveTab(item.tab)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-medium transition-colors ${
              activeTab === item.tab ? "text-brand" : "text-muted-foreground"
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

function LoanErrorState({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
          <ShieldX className="w-10 h-10 text-destructive" />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-foreground">Loan Application Unavailable</h1>
          <p className="text-muted-foreground text-sm mt-2">
            Only Regular Members can apply for a loan.
          </p>
        </div>

        <div className="border border-border rounded-xl p-5 text-left space-y-3">
          <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-brand" />
            How to become a Regular Member:
          </h2>
          <ul className="space-y-2 text-sm text-foreground list-disc pl-5">
            <li>Complete the Pre-Membership Education Seminar (PMES)</li>
            <li>Pay the full membership fee and initial share capital</li>
            <li>Maintain the minimum savings deposit for 6 months</li>
            <li>Get approved by the Board of Directors</li>
          </ul>
        </div>

        <Button variant="brand" size="xl" className="w-full" onClick={onBack}>
          Go Back to Home
        </Button>
      </div>
    </div>
  );
}
