import { useState } from "react";
import { Search, ArrowUpRight, ArrowDownLeft } from "lucide-react";

type TabType = "All" | "Payments" | "Loans" | "Fees";

interface Transaction {
  id: string;
  type: string;
  title: string;
  ref: string;
  date: string;
  amount: string;
  status: string;
  isInflow: boolean;
}

const TRANSACTIONS: Transaction[] = [
  {
    id: "1",
    type: "payment",
    title: "Loan Payment — March",
    ref: "TXN-20260315",
    date: "Mar 15, 2026 • 10:24 AM",
    amount: "-₱1,500.00",
    status: "Completed",
    isInflow: false,
  },
  {
    id: "2",
    type: "loan",
    title: "Loan Disbursed",
    ref: "LN-2026-0042",
    date: "Feb 02, 2026 • 02:11 PM",
    amount: "+₱15,000.00",
    status: "Completed",
    isInflow: true,
  },
  {
    id: "3",
    type: "fee",
    title: "Membership Fee",
    ref: "MF-2026-0118",
    date: "Jan 18, 2026 • 09:02 AM",
    amount: "-₱200.00",
    status: "Completed",
    isInflow: false,
  },
  {
    id: "4",
    type: "fee",
    title: "Initial Share Capital",
    ref: "SC-2026-0118",
    date: "Jan 18, 2026 • 09:02 AM",
    amount: "-₱5,000.00",
    status: "Completed",
    isInflow: false,
  },
];

export function DashboardHistory() {
  const [activeTab, setActiveTab] = useState<TabType>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTransactions = TRANSACTIONS.filter((txn) => {
    // Tab filtering
    if (activeTab === "Payments" && txn.type !== "payment") return false;
    if (activeTab === "Loans" && txn.type !== "loan") return false;
    if (activeTab === "Fees" && txn.type !== "fee") return false;

    // Search filtering
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        txn.title.toLowerCase().includes(q) ||
        txn.ref.toLowerCase().includes(q) ||
        txn.amount.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto w-full space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-1">Payment History</h1>
        <p className="text-sm text-muted-foreground">All your transactions and e-receipts in one place.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search reference or description"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full h-10 pl-9 pr-4 rounded-lg border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-shadow"
        />
      </div>

      <div className="bg-muted p-1 rounded-lg flex items-center">
        {(["All", "Payments", "Loans", "Fees"] as TabType[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 text-sm font-medium py-1.5 rounded-md transition-all ${
              activeTab === tab
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm">
        {filteredTransactions.length > 0 ? (
          <div className="divide-y divide-border">
            {filteredTransactions.map((txn) => (
              <div key={txn.id} className="p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    txn.isInflow ? "bg-blue-100 text-blue-600" : "bg-muted text-foreground"
                  }`}
                >
                  {txn.isInflow ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-foreground truncate">{txn.title}</p>
                  <p className="text-xs text-muted-foreground truncate uppercase tracking-tight">
                    {txn.ref} &bull; {txn.date}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <p
                    className={`font-bold text-sm ${
                      txn.isInflow ? "text-blue-600" : "text-foreground"
                    }`}
                  >
                    {txn.amount}
                  </p>
                  <p className="text-[10px] text-muted-foreground uppercase">{txn.status}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-muted-foreground text-sm">
            No transactions found.
          </div>
        )}
      </div>
    </main>
  );
}
