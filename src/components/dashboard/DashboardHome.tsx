import { useState } from "react";
import {
  Home,
  Clock,
  MessageCircle,
  MoreHorizontal,
  CreditCard,
  User,
  ChevronRight,
  AlertTriangle,
  ShieldX,
  BookOpen,
  Sparkles,
  Check,
  QrCode,
  ArrowDown,
  ArrowUp,
  AlertCircle,
  PiggyBank
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DashboardHistory } from "./DashboardHistory";
import { DashboardChat } from "./DashboardChat";
import { DashboardMore } from "./DashboardMore";
import { DashboardProfile } from "./DashboardProfile";
import { DashboardGrowth } from "./DashboardGrowth";
import { DashboardMembershipPaymentFlow } from "./DashboardMembershipPaymentFlow";
import { DashboardSavingsDepositFlow } from "./DashboardSavingsDepositFlow";
import logo from "@/assets/logo.png";

type Tab = "home" | "history" | "chat" | "more" | "profile";

const navItems: { icon: typeof Home; label: string; tab: Tab }[] = [
  { icon: Home, label: "Home", tab: "home" },
  { icon: Clock, label: "History", tab: "history" },
  { icon: MessageCircle, label: "Chat", tab: "chat" },
  { icon: MoreHorizontal, label: "More", tab: "more" },
];


export function DashboardHome() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [showLoanError, setShowLoanError] = useState(false);
  const [showPaymentFlow, setShowPaymentFlow] = useState(false);
  const [showSavingsFlow, setShowSavingsFlow] = useState(false);
  const [paidShareCapital, setPaidShareCapital] = useState(0);
  const [savingsBalance, setSavingsBalance] = useState(0);
  const [hasPaidInitialDue, setHasPaidInitialDue] = useState(false);

  // Mocking the data chosen during Onboarding Step Subscription
  const pendingSharesValue = 3; 
  const initialFeesAmount = 700;
  const totalDueAmount = initialFeesAmount + (pendingSharesValue * 100);

  if (showLoanError) {
    return <LoanErrorState onBack={() => setShowLoanError(false)} />;
  }

  if (showPaymentFlow) {
    return (
      <DashboardMembershipPaymentFlow 
        defaultShares={pendingSharesValue}
        onBack={() => setShowPaymentFlow(false)} 
        onSuccess={(amount) => {
          setPaidShareCapital(prev => prev + amount);
          setHasPaidInitialDue(true);
          setShowPaymentFlow(false);
        }}
      />
    );
  }

  if (showSavingsFlow) {
    return (
      <DashboardSavingsDepositFlow 
        onBack={() => setShowSavingsFlow(false)} 
        onSuccess={(amount) => {
          setSavingsBalance(prev => prev + amount);
          setShowSavingsFlow(false);
        }}
      />
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 border-r border-border flex-col bg-card">
        <div className="p-6 flex items-center justify-center border-b border-border">
          <img src={logo} alt="TAM-AN BMPC Logo" className="h-12 w-auto object-contain" />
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
        {activeTab !== "profile" && (
          <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card shrink-0">
            <div>
              <p className="text-sm text-muted-foreground">Good day, Hello</p>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-foreground">Member</h1>
                <Badge className="bg-brand-light text-brand border-0 text-[10px] font-semibold px-2 py-0.5">
                  Associate Member
                </Badge>
              </div>
            </div>
            <button 
              onClick={() => setActiveTab("profile")}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors cursor-pointer"
            >
              <User className="w-5 h-5 text-muted-foreground" />
            </button>
          </header>
        )}

        {/* Tab content */}
        {activeTab === "home" && (
          <main className="flex-1 p-6 lg:p-8 max-w-3xl mx-auto w-full space-y-6">
            {/* Membership Status Card */}
            <div className="rounded-2xl bg-[#4b6bfb] bg-gradient-to-br from-[#4b6bfb] to-[#6b4bfb] p-6 text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/4" />
               <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full bg-white/5 translate-y-1/3 translate-x-1/2" />
               
               <div className="relative z-10 space-y-4">
                 <div className="flex items-center gap-2">
                   <Sparkles className="w-4 h-4 opacity-80" />
                   <p className="text-sm font-medium opacity-80">Membership Status</p>
                 </div>
                 
                 <div>
                   <h2 className="text-2xl font-bold tracking-tight mb-1">
                     {paidShareCapital >= 5000 ? "Pending Bookkeeper Classification" : "Awaiting Approval"}
                   </h2>
                   <p className="text-sm opacity-90">
                     {paidShareCapital >= 5000 
                       ? "You have paid the minimum share capital. Your account is being verified for Regular Membership." 
                       : "Your application is with the Bookkeeper for classification."}
                   </p>
                 </div>

                 <div className="pt-2">
                   <div className="flex justify-between items-center text-xs mb-2">
                     <span>Share Capital Progress</span>
                     <span className="font-medium">₱{paidShareCapital.toLocaleString()} / ₱5,000</span>
                   </div>
                   <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                     <div 
                       className="h-full bg-white rounded-full transition-all duration-500" 
                       style={{ width: `${Math.min(100, (paidShareCapital / 5000) * 100)}%` }} 
                     />
                   </div>
                   {paidShareCapital < 5000 && (
                     <p className="text-[10px] opacity-70 mt-2 text-right">
                       Pay ₱{(5000 - paidShareCapital).toLocaleString()} more to unlock Regular Member status.
                     </p>
                   )}
                 </div>
               </div>
            </div>

            {/* Payment Due Card */}
            {!hasPaidInitialDue && (
              <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-5 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-destructive flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Payment Due Today
                  </h3>
                  <p className="text-sm text-foreground mt-1">
                    Initial Fees + {pendingSharesValue} Share Capital
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-destructive tracking-tight">₱{totalDueAmount.toLocaleString()}</p>
                  <button 
                    onClick={() => setShowPaymentFlow(true)}
                    className="mt-2 text-xs font-bold bg-destructive text-destructive-foreground hover:bg-destructive/90 px-5 py-2 rounded-full transition-colors"
                  >
                    Pay Now
                  </button>
                </div>
              </div>
            )}

            {/* Savings Deposit Card */}
            <div className="border border-border rounded-2xl bg-card p-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#1e40af] uppercase tracking-wider mb-1">Savings Deposit</p>
                <p className="text-3xl font-extrabold tracking-tight text-foreground">
                  ₱{(savingsBalance + (hasPaidInitialDue ? 500 : 0)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-[#dcfce7] flex items-center justify-center shrink-0">
                <PiggyBank className="w-6 h-6 text-[#16a34a]" />
              </div>
            </div>

            {/* Credit Limit Card */}
            <div className="border border-border rounded-2xl bg-card p-5">
              <div className="flex items-center gap-2 text-muted-foreground mb-3">
                <CreditCard className="w-4 h-4" />
                <p className="text-sm">Pre-approved Credit Limit</p>
              </div>
              <p className="text-3xl font-extrabold tracking-tight text-foreground">₱15,000</p>
              <p className="text-xs text-muted-foreground mt-1">Unlocks once you become a Regular Member</p>
            </div>

            {/* Steps Card */}
            <div className="border border-border rounded-2xl bg-card p-6 space-y-5">
              <h2 className="text-lg font-bold text-foreground">Apply in 4 easy steps</h2>
              <ol className="space-y-4">
                <li className="flex items-center gap-3 text-muted-foreground line-through opacity-70">
                  <span className="w-6 h-6 rounded-full bg-brand text-brand-foreground text-xs font-bold flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-sm">Membership application</span>
                </li>
                <li className="flex items-center gap-3 text-muted-foreground line-through opacity-70">
                  <span className="w-6 h-6 rounded-full bg-brand text-brand-foreground text-xs font-bold flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-sm">Pre-Membership Education Seminar</span>
                </li>
                <li className="flex items-center gap-3 text-muted-foreground line-through opacity-70">
                  <span className="w-6 h-6 rounded-full bg-brand text-brand-foreground text-xs font-bold flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-sm">Pay initial fees & share capital</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-brand-light text-brand text-xs font-bold flex items-center justify-center shrink-0">
                    4
                  </span>
                  <span className="text-sm text-foreground">Board of Directors approval</span>
                </li>
              </ol>
              <Button variant="outline" className="rounded-full gap-2 mt-2 h-9 text-sm" size="sm">
                <BookOpen className="w-4 h-4" />
                Read the FAQ
                <ChevronRight className="w-3 h-3" />
              </Button>
            </div>

            {/* Action Cards */}
            <div className="grid grid-cols-2 gap-4">
              {/* Pay membership fee */}
              <div 
                className="border border-border rounded-xl bg-card p-4 flex flex-col items-start gap-3 cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => setShowPaymentFlow(true)}
              >
                <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-brand">
                  <QrCode className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground">Pay membership fee</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">via GCash QR</p>
                </div>
              </div>

              {/* Apply for loan */}
              <div 
                className="border border-border rounded-xl bg-card p-4 flex flex-col items-start gap-3 cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => setShowLoanError(true)}
              >
                 <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-brand">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground">Apply for loan</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Regular members only</p>
                </div>
              </div>

              {/* Deposit to savings */}
              <div 
                className="border border-border rounded-xl bg-card p-4 flex flex-col items-start gap-3 cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => setShowSavingsFlow(true)}
              >
                <div className="w-8 h-8 rounded-full bg-[#dcfce7] flex items-center justify-center text-[#16a34a]">
                  <ArrowDown className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground">Deposit savings</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Add to balance</p>
                </div>
              </div>

              {/* Withdraw savings */}
              <div 
                className="border border-border rounded-xl bg-card p-4 flex flex-col items-start gap-3 cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => alert("Withdrawal feature requires Bookkeeper clearance.")}
              >
                <div className="w-8 h-8 rounded-full bg-[#fce7f3] flex items-center justify-center text-[#db2777]">
                  <ArrowUp className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground">Withdraw</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Cash out funds</p>
                </div>
              </div>
            </div>

            <DashboardGrowth />
          </main>
        )}

        {activeTab === "history" && <DashboardHistory />}
        {activeTab === "chat" && <DashboardChat />}
        {activeTab === "more" && <DashboardMore />}
        {activeTab === "profile" && <DashboardProfile />}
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
