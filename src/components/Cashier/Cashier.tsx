import React, { useState, useEffect } from 'react';
import logo from '@/assets/logo.png';
import { 
  Home, 
  Send, 
  FileText, 
  Archive, 
  ReceiptText,
  Wallet,
  Banknote,
  Receipt,
  Coins,
  Bell, 
  Menu,
  X,
  UserCircle, 
  ChevronDown
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function CashierDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.title = "Cashier - TAM-AN BMPC";
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden" 
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transform transition-transform duration-200 ease-in-out lg:relative lg:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Logo Area */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-slate-200">
          <img src={logo} alt="TAM-AN BMPC Logo" className="h-10 w-auto object-contain" />
          <button className="lg:hidden text-slate-500 hover:text-slate-700" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 bg-blue-100 text-blue-600 rounded-xl font-medium transition-colors">
            <Home className="w-5 h-5" />
            Overview
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <Send className="w-5 h-5" />
            Disbursements
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <FileText className="w-5 h-5" />
            Transaction Logs
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <Archive className="w-5 h-5" />
            Cash Drawer
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <ReceiptText className="w-5 h-5" />
            Issue Receipt
          </a>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden lg:w-[calc(100%-16rem)]">
        
        {/* Header */}
        <header className="h-20 bg-white/50 flex items-center justify-between px-4 sm:px-8 gap-4 sm:gap-6">
          <div className="flex items-center">
            <button 
              className="lg:hidden text-slate-500 hover:text-slate-700 mr-4"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
          
          <div className="flex items-center gap-4 sm:gap-6 ml-auto">
            <button className="text-slate-400 hover:text-slate-600 transition-colors">
            <Bell className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-3 bg-white border border-slate-200 py-2 px-4 rounded-full cursor-pointer hover:bg-slate-50 transition-colors shadow-sm">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
              <UserCircle className="w-5 h-5" />
            </div>
            <span className="font-medium text-sm text-slate-700">Cashier</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-8 pt-4">
          
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-slate-900">Cashier</h1>
            <p className="text-slate-500 mt-1">Disburse funds & record transactions</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Cash On Hand</p>
                  <h3 className="text-3xl font-semibold text-slate-900">₱245,000.00</h3>
                </div>
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-sm">
                  <Wallet className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">To Disburse Today</p>
                  <h3 className="text-3xl font-semibold text-slate-900">₱33,000.00</h3>
                </div>
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-700">
                  <Banknote className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Receipts Issued</p>
                  <h3 className="text-3xl font-semibold text-slate-900">42</h3>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                  <Receipt className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Coins Float</p>
                  <h3 className="text-3xl font-semibold text-slate-900">₱1,200.00</h3>
                </div>
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                  <Coins className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Pending Disbursements */}
          <Card className="mb-8 shadow-sm border-slate-200 rounded-2xl">
            <CardHeader className="pb-4 pt-6 px-6">
              <CardTitle className="text-lg font-semibold text-slate-800">Pending disbursements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 px-6 pb-6">
              {[
                { name: 'Mark Villanueva', id: 'LN-2034', approvedBy: 'L. Officer', time: 'Today 2:00 PM', amount: '₱15,000.00' },
                { name: 'Carla Reyes', id: 'LN-2035', approvedBy: 'L. Officer', time: 'Today 3:30 PM', amount: '₱8,000.00' }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-5 rounded-xl border border-slate-200 bg-white shadow-sm hover:border-blue-100 transition-colors">
                  <div>
                    <h4 className="text-base font-semibold text-slate-900">{item.name} • {item.id}</h4>
                    <p className="text-sm text-slate-500 mt-0.5">Approved by {item.approvedBy} · {item.time}</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-lg font-bold text-slate-900">{item.amount}</span>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 shadow-sm">
                      Disburse & log
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Today's transaction ledger */}
          <Card className="mb-8 shadow-sm border-slate-200 rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between py-5 px-6 border-b border-transparent">
              <CardTitle className="text-lg font-semibold text-slate-800">Today's transaction ledger</CardTitle>
              <Button variant="outline" className="text-sm font-medium rounded-full px-5">Print summary</Button>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-transparent hover:bg-transparent border-slate-100">
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">TX ID</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Member</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Type</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Amount</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Channel</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { id: 'TX-9981', date: '2026-04-17', member: 'Maria Santos', type: 'Loan Payment', typeColor: 'emerald', amount: '+₱4,500.00', channel: 'QR', isNegative: false },
                    { id: 'TX-9982', date: '2026-04-17', member: 'Liza Aquino', type: 'Disbursement', typeColor: 'blue', amount: '-₱25,000.00', channel: 'Cash', isNegative: true },
                    { id: 'TX-9983', date: '2026-04-16', member: 'Juan Dela Cruz', type: 'Membership Fee', typeColor: 'emerald', amount: '+₱600.00', channel: 'QR', isNegative: false },
                    { id: 'TX-9984', date: '2026-04-16', member: 'Ana Reyes', type: 'Share Capital', typeColor: 'emerald', amount: '+₱1,000.00', channel: 'QR', isNegative: false },
                    { id: 'TX-9985', date: '2026-04-15', member: 'Pedro Lim', type: 'Membership Fee', typeColor: 'emerald', amount: '+₱600.00', channel: 'QR', isNegative: false },
                  ].map((tx) => (
                    <TableRow key={tx.id} className="hover:bg-slate-50/80 transition-colors border-slate-100">
                      <TableCell className="px-6 py-4 text-sm text-slate-600">{tx.id}</TableCell>
                      <TableCell className="px-6 py-4 text-sm text-slate-600">{tx.date}</TableCell>
                      <TableCell className="px-6 py-4 text-sm font-medium text-slate-900">{tx.member}</TableCell>
                      <TableCell className="px-6 py-4">
                        <Badge variant="outline" className={`border-0 font-medium ${
                          tx.typeColor === 'emerald' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                        }`}>
                          {tx.type}
                        </Badge>
                      </TableCell>
                      <TableCell className={`px-6 py-4 text-sm font-semibold text-right ${tx.isNegative ? 'text-red-600' : 'text-slate-900'}`}>
                        {tx.amount}
                      </TableCell>
                      <TableCell className="px-6 py-4 text-sm text-slate-600">
                        {tx.channel}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}