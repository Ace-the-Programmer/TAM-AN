import React, { useState } from "react";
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
import { DashboardLoanApplicationFlow } from "./DashboardLoanApplicationFlow";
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
  const [showLoanFlow, setShowLoanFlow] = useState(false);
  const [showPaymentFlow, setShowPaymentFlow] = useState(false);
  const [showSavingsFlow, setShowSavingsFlow] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [paidShareCapital, setPaidShareCapital] = useState(() => {
    if (typeof window === "undefined") return 0;
    const user = JSON.parse(localStorage.getItem('taman_current_user') || '{}');
    const phone = user.phone || 'guest';
    return Number(localStorage.getItem(`paidShareCapital_${phone}`)) || 0;
  });
  const [savingsBalance, setSavingsBalance] = useState(() => {
    if (typeof window === "undefined") return 0;
    const user = JSON.parse(localStorage.getItem('taman_current_user') || '{}');
    const phone = user.phone || 'guest';
    return Number(localStorage.getItem(`savingsBalance_${phone}`)) || 0;
  });
  const [hasPaidInitialDue, setHasPaidInitialDue] = useState(() => {
    if (typeof window === "undefined") return false;
    const user = JSON.parse(localStorage.getItem('taman_current_user') || '{}');
    const phone = user.phone || 'guest';
    return localStorage.getItem(`paidShareCapital_${phone}`) !== null;
  });
  const [applicationStatus, setApplicationStatus] = useState(() => {
    if (typeof window === "undefined") return "awaiting";
    const user = JSON.parse(localStorage.getItem('taman_current_user') || '{}');
    const phone = user.phone || 'guest';
    return localStorage.getItem(`applicationStatus_${phone}`) || "awaiting";
  });
  const [memberClassification, setMemberClassification] = useState(() => {
    if (typeof window === "undefined") return "Associate";
    const user = JSON.parse(localStorage.getItem('taman_current_user') || '{}');
    const phone = user.phone || 'guest';
    return localStorage.getItem(`memberClassification_${phone}`) || "Associate";
  });
  const [currentUser, setCurrentUser] = useState<any>(null);

  React.useEffect(() => {

    const user = localStorage.getItem('taman_current_user');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);

    const handleStorageChange = () => {
      const userStr = localStorage.getItem('taman_current_user');
      const user = userStr ? JSON.parse(userStr) : null;
      if (!user) return;
      const phone = user.phone || 'guest';

      const saved = localStorage.getItem(`applicationStatus_${phone}`);
      if (saved) setApplicationStatus(saved);
      const paid = localStorage.getItem(`paidShareCapital_${phone}`);
      if (paid) {
        setPaidShareCapital(Number(paid));
        setHasPaidInitialDue(true);
      }
      const savings = localStorage.getItem(`savingsBalance_${phone}`);
      if (savings) setSavingsBalance(Number(savings));
      const classification = localStorage.getItem(`memberClassification_${phone}`);
      if (classification) {
        setMemberClassification(classification);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    const interval = setInterval(handleStorageChange, 1000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  const [pendingSharesValue, setPendingSharesValue] = useState(() => {
    if (typeof window === "undefined") return 0;
    const user = JSON.parse(localStorage.getItem('taman_current_user') || '{}');
    return user.initialShares !== undefined ? Number(user.initialShares) : 0;
  });
  
  const initialFeesAmount = 700;
  const totalDueAmount = initialFeesAmount + (pendingSharesValue * 100);
  const totalProgress = paidShareCapital + savingsBalance;

  const addTransaction = (txn: { type: string; title: string; ref: string; amount: string; isInflow: boolean }) => {
    const saved = localStorage.getItem("taman_transactions");
    const transactions = saved ? JSON.parse(saved) : [];
    const newTxn = {
      ...txn,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + " • " + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      status: "Completed",
      userPhone: currentUser?.phone || "unknown",
    };
    localStorage.setItem("taman_transactions", JSON.stringify([newTxn, ...transactions]));
  };

  if (showLoanError) {
    return <LoanErrorState onBack={() => setShowLoanError(false)} />;
  }

  if (showLoanFlow) {
    return (
      <DashboardLoanApplicationFlow 
        onBack={() => setShowLoanFlow(false)}
        onSuccess={() => setShowLoanFlow(false)}
      />
    );
  }

  if (showPaymentFlow) {
    return (
      <DashboardMembershipPaymentFlow 
        defaultShares={hasPaidInitialDue ? 0 : pendingSharesValue}
        hasPaidInitial={hasPaidInitialDue}
        onBack={() => setShowPaymentFlow(false)} 
        onSuccess={(amount) => {
          const userPhone = currentUser?.phone || "guest";
          const shareCapitalPaid = amount;
          
          setPaidShareCapital(prev => {
            const newTotal = prev + shareCapitalPaid;
            localStorage.setItem(`paidShareCapital_${userPhone}`, newTotal.toString());
            localStorage.setItem('paidShareCapital', newTotal.toString()); // Legacy global sync
            return newTotal;
          });
          
          window.dispatchEvent(new Event('storage'));
          setHasPaidInitialDue(true);
          setShowPaymentFlow(false);
          addTransaction({
            type: "fee",
            title: hasPaidInitialDue ? "Share Capital Payment" : "Initial Fees & Share Capital",
            ref: `MF-${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
            amount: `-₱${amount.toLocaleString()}`, // Use actual passed amount
            isInflow: false
          });
        }}
      />
    );
  }

  if (showSavingsFlow) {
    return (
      <DashboardSavingsDepositFlow 
        onBack={() => setShowSavingsFlow(false)} 
        onSuccess={(amount) => {
          setSavingsBalance(prev => {
            const newVal = prev + amount;
            const userPhone = currentUser?.phone || "guest";
            localStorage.setItem(`savingsBalance_${userPhone}`, newVal.toString());
            return newVal;
          });
          setShowSavingsFlow(false);
          addTransaction({
            type: "payment",
            title: "Savings Deposit",
            ref: `SD-${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
            amount: `+₱${amount.toLocaleString()}`,
            isInflow: true
          });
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

      {/* Main content — bottom padding on small screens clears the fixed mobile tab bar */}
      <div className="flex flex-1 min-w-0 flex-col max-lg:pb-[calc(4.75rem+env(safe-area-inset-bottom,0px))] lg:pb-0">
        {/* Top bar */}
        {activeTab !== "profile" && (
          <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card shrink-0">
            <div>
              <p className="text-sm text-muted-foreground">Good day,</p>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-foreground">
                  {currentUser ? `${currentUser.firstName || "New"} ${currentUser.lastName || "Member"}` : "Guest"}
                </h1>
                <Badge className={`${memberClassification === 'Regular' ? 'bg-emerald-100 text-emerald-700' : 'bg-brand-light text-brand'} border-0 text-[10px] font-semibold px-2 py-0.5`}>
                  {memberClassification === 'Regular' ? 'Regular Member' : 'Associate Member'}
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
          <main className="mx-auto w-full max-w-3xl flex-1 space-y-4 sm:space-y-6 p-4 sm:p-6 lg:max-w-6xl lg:p-8 overflow-hidden">
            {isLoading ? (
              <div className="space-y-4 sm:space-y-6 animate-pulse">
                {/* Banner Skeleton */}
                <div className="w-full h-40 sm:h-48 rounded-2xl bg-muted border border-border"></div>
                {/* Payment Due Notification Skeleton */}
                {!hasPaidInitialDue && <div className="w-full h-16 sm:h-20 rounded-xl bg-orange-100/50 border border-orange-200"></div>}
                {/* Progress Skeleton */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="w-full h-28 sm:h-32 rounded-xl bg-muted border border-border"></div>
                  <div className="w-full h-28 sm:h-32 rounded-xl bg-muted border border-border"></div>
                </div>
                {/* Action Cards Skeleton */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-6">
                  <div className="w-full h-20 sm:h-24 rounded-xl bg-muted border border-border"></div>
                  <div className="w-full h-20 sm:h-24 rounded-xl bg-muted border border-border"></div>
                  <div className="w-full h-20 sm:h-24 rounded-xl bg-muted border border-border"></div>
                  <div className="w-full h-20 sm:h-24 rounded-xl bg-muted border border-border"></div>
                </div>
              </div>
            ) : (
              <>
            {/* Membership status — same layout as before, full width on web */}
            <div className="relative w-full overflow-hidden rounded-2xl bg-[#4b6bfb] bg-gradient-to-br from-[#4b6bfb] to-[#6b4bfb] p-5 sm:p-8 text-white">
              <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/4 -translate-y-1/2 rounded-full bg-white/10" />
              <div className="absolute bottom-0 right-0 h-40 w-40 translate-x-1/2 translate-y-1/3 rounded-full bg-white/5" />

              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 opacity-80" />
                  <p className="text-sm font-medium opacity-80">Membership Status</p>
                </div>

                <div>
                  <h2 className="mb-1 text-xl sm:text-2xl font-bold tracking-tight break-words">
                    {memberClassification === "Regular" 
                      ? "Welcome to TAM-AN BMPC!"
                      : applicationStatus === "approved" 
                      ? "Application Approved"
                      : applicationStatus === "rejected"
                      ? "Application Rejected"
                      : totalProgress >= 5000 
                      ? "Pending Bookkeeper Classification" 
                      : "Awaiting Approval"}
                  </h2>
                  <p className="text-sm opacity-90">
                    {memberClassification === "Regular"
                      ? "Congratulations! You have been officially classified as a Regular Member."
                      : applicationStatus === "approved"
                      ? "Your application form is now approved, waiting for bookkeeper to classify you as a regular member."
                      : applicationStatus === "rejected"
                      ? "Your application was rejected. Please contact support."
                      : totalProgress >= 5000
                      ? "You have met the ₱5,000 deposit requirement. Your account is being verified for Regular Membership."
                      : "Your application is with the Bookkeeper for classification."}
                  </p>
                </div>

                <div className="pt-2">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span>Regular Member Progress</span>
                    <span className="font-medium">₱{totalProgress.toLocaleString()} / ₱5,000</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-white transition-all duration-500"
                      style={{ width: `${Math.min(100, (totalProgress / 5000) * 100)}%` }}
                    />
                  </div>
                  {totalProgress < 5000 && (
                    <p className="mt-2 text-right text-[10px] opacity-70">
                      Deposit ₱{(5000 - totalProgress).toLocaleString()} more to unlock Regular Member status.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment due — fully responsive stacking */}
            {!hasPaidInitialDue && (
              <div className="flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-destructive/20 bg-destructive/5 p-4 sm:p-6">
                <div className="min-w-0">
                  <h3 className="flex items-center gap-2 font-semibold text-destructive">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    Payment Due Today
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-foreground break-words">
                    Initial Fees + {pendingSharesValue} Share Capital
                  </p>
                </div>
                <div className="shrink-0 flex items-center justify-between sm:block sm:text-right w-full sm:w-auto border-t border-destructive/10 sm:border-0 pt-3 sm:pt-0">
                  <p className="text-lg sm:text-2xl font-black tracking-tight text-destructive">₱{totalDueAmount.toLocaleString()}</p>
                  <button
                    type="button"
                    onClick={() => setShowPaymentFlow(true)}
                    className="mt-0 sm:mt-2 rounded-full bg-destructive px-5 py-2 text-xs font-bold text-destructive-foreground transition-colors hover:bg-destructive/90 shrink-0"
                  >
                    Pay Now
                  </button>
                </div>
              </div>
            )}

            {/* Savings + credit: side by side on large screens */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

              {/* Savings Deposit Card */}
              <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-4 sm:p-5">
                <div>
                  <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-[#1e40af]">Savings Deposit</p>
                  <p className="text-3xl font-extrabold tracking-tight text-foreground">
                    ₱
                    {(savingsBalance + (hasPaidInitialDue ? 500 : 0)).toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#dcfce7]">
                  <PiggyBank className="h-6 w-6 text-[#16a34a]" />
                </div>
              </div>

              {/* Credit Limit Card */}
              <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2 text-muted-foreground">
                  <CreditCard className="h-4 w-4" />
                  <p className="text-sm">Pre-approved Credit Limit</p>
                </div>
                <p className="text-3xl font-extrabold tracking-tight text-foreground">₱15,000</p>
                <p className="mt-1 text-xs text-muted-foreground">Unlocks once you become a Regular Member</p>
              </div>
            </div>

            {/* Steps Card */}
            <div className="border border-border rounded-2xl bg-card p-4 sm:p-6 space-y-4 sm:space-y-5">
              <h2 className="text-base sm:text-lg font-bold text-foreground">Apply in 4 easy steps</h2>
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
                <ChevronRight className="w-3 h-3 ml-1" />
              </Button>
            </div>

            {/* Action Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {/* Pay membership fee or Add share capital */}
              <div 
                className="border border-border rounded-xl bg-card p-3 sm:p-4 flex flex-col items-start gap-3 cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => setShowPaymentFlow(true)}
              >
                 <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-brand shrink-0">
                  <QrCode className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-foreground">{hasPaidInitialDue ? "Add share capital" : "Pay membership fee"}</h3>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">via GCash QR</p>
                </div>
              </div>

              {/* Apply for loan */}
              <div 
                className="border border-border rounded-xl bg-card p-3 sm:p-4 flex flex-col items-start gap-3 cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => {
                  if (memberClassification === "Regular") {
                    setShowLoanFlow(true);
                  } else {
                    setShowLoanError(true);
                  }
                }}
              >
                 <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-brand shrink-0">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-foreground">Apply for loan</h3>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">Regular members only</p>
                </div>
              </div>

              {/* Deposit to savings */}
              <div 
                className="border border-border rounded-xl bg-card p-3 sm:p-4 flex flex-col items-start gap-3 cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => setShowSavingsFlow(true)}
              >
                <div className="w-8 h-8 rounded-full bg-[#dcfce7] flex items-center justify-center text-[#16a34a] shrink-0">
                  <ArrowDown className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-foreground">Deposit savings</h3>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">Add to balance</p>
                </div>
              </div>

              {/* Withdraw savings */}
              <div 
                className="border border-border rounded-xl bg-card p-3 sm:p-4 flex flex-col items-start gap-3 cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => alert("Withdrawal feature requires Bookkeeper clearance.")}
              >
                <div className="w-8 h-8 rounded-full bg-[#fce7f3] flex items-center justify-center text-[#db2777] shrink-0">
                  <ArrowUp className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-foreground">Withdraw</h3>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">Cash out funds</p>
                </div>
              </div>
            </div>

            <DashboardGrowth />
          </>
        )}
      </main>
    )}

        {activeTab === "history" && <DashboardHistory />}
        {activeTab === "chat" && <DashboardChat />}
        {activeTab === "more" && <DashboardMore />}
        {activeTab === "profile" && <DashboardProfile />}
      </div>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed inset-x-0 bottom-0 z-50 flex justify-around border-t border-border bg-card pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]">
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
