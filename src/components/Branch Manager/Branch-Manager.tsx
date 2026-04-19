import React, { useState } from 'react';
import logo from '@/assets/logo.png';
import { 
  Home, 
  BarChart3, 
  SlidersHorizontal, 
  Key, 
  ShieldCheck, 
  AlertCircle, 
  Database,
  Wallet,
  Activity,
  CreditCard,
  Shield,
  Bell, 
  Menu,
  X,
  UserCircle, 
  ChevronDown,
  Percent,
  Server,
  Smartphone
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function BranchManagerDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden" 
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR (Clean Design, Updated for Branch Manager) */}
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
            <BarChart3 className="w-5 h-5" />
            Financial Oversight
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <SlidersHorizontal className="w-5 h-5" />
            Credit Configuration
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <Key className="w-5 h-5" />
            RBAC & Permissions
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <ShieldCheck className="w-5 h-5" />
            Audit & Security
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <AlertCircle className="w-5 h-5" />
            Disputes & Overrides
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <Database className="w-5 h-5" />
            Backups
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
            <span className="font-medium text-sm text-slate-700">Branch Manager</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-8 pt-4">
          
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-slate-900">Branch Manager</h1>
            <p className="text-slate-500 mt-1">Super admin · Solano, Nueva Vizcaya branch</p>
          </div>

          {/* Stats Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Cash On Hand</p>
                  <h3 className="text-3xl font-semibold text-slate-900">₱1,245,000.00</h3>
                </div>
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-sm">
                  <Wallet className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Loans Outstanding</p>
                  <h3 className="text-3xl font-semibold text-slate-900">₱4,580,000.00</h3>
                </div>
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-700">
                  <Activity className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Share Capital Pool</p>
                  <h3 className="text-3xl font-semibold text-slate-900">₱6,120,000.00</h3>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                  <CreditCard className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Reserves</p>
                  <h3 className="text-3xl font-semibold text-slate-900">₱980,000.00</h3>
                </div>
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                  <Shield className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Middle Row: Credit Config & Backups */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            
            {/* Credit configuration (Takes up 2 columns) */}
            <Card className="lg:col-span-2 shadow-sm border-slate-200 rounded-2xl">
              <CardHeader className="pb-4 pt-6 px-6">
                <CardTitle className="text-lg font-semibold text-slate-800">Credit configuration</CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Base Interest Rate */}
                  <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Base Interest Rate</p>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="text-2xl font-bold text-slate-900">1.25</span>
                      <span className="text-sm font-medium text-slate-500">% / mo</span>
                    </div>
                    <Button variant="outline" className="rounded-full text-sm font-medium border-slate-200 shadow-sm flex items-center gap-2">
                      <Percent className="w-3.5 h-3.5" /> Adjust
                    </Button>
                  </div>
                  
                  {/* Membership Fee */}
                  <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Membership Fee</p>
                    <div className="mb-4">
                      <span className="text-2xl font-bold text-slate-900">₱200.00</span>
                    </div>
                    <Button variant="outline" className="rounded-full text-sm font-medium border-slate-200 shadow-sm">
                      Update fee
                    </Button>
                  </div>

                  {/* Min. Share Capital */}
                  <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Min. Share Capital</p>
                    <div className="mb-4">
                      <span className="text-2xl font-bold text-slate-900">₱5,000.00</span>
                    </div>
                    <Button variant="outline" className="rounded-full text-sm font-medium border-slate-200 shadow-sm">
                      Update
                    </Button>
                  </div>

                  {/* Max Pre-Approve Limit */}
                  <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Max Pre-Approve Limit</p>
                    <div className="mb-4">
                      <span className="text-2xl font-bold text-slate-900">₱150,000.00</span>
                    </div>
                    <Button variant="outline" className="rounded-full text-sm font-medium border-slate-200 shadow-sm">
                      Update
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Backups & system health (Takes up 1 column) */}
            <Card className="shadow-sm border-slate-200 rounded-2xl flex flex-col">
              <CardHeader className="pb-4 pt-6 px-6">
                <CardTitle className="text-lg font-semibold text-slate-800">Backups & system health</CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-6 flex-1 flex flex-col justify-between">
                <div className="space-y-3 mb-6">
                  {/* Backup status */}
                  <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">Last backup</h4>
                      <p className="text-xs text-slate-500 mt-0.5">2026-04-17 02:00 · 1.2 GB</p>
                    </div>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-0 font-medium">Healthy</Badge>
                  </div>
                  {/* Database replica */}
                  <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">Database replica</h4>
                      <p className="text-xs text-slate-500 mt-0.5">Sync lag 0.4s</p>
                    </div>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-0 font-medium">Online</Badge>
                  </div>
                  {/* SMS Gateway */}
                  <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">SMS gateway</h4>
                      <p className="text-xs text-slate-500 mt-0.5">98.7% delivery (24h)</p>
                    </div>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-0 font-medium">Online</Badge>
                  </div>
                </div>
                <Button variant="outline" className="w-full rounded-xl font-medium shadow-sm border-slate-200 py-6">
                  Run backup now
                </Button>
              </CardContent>
            </Card>

          </div>

          {/* Third Row: RBAC & Disputes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            
            {/* RBAC · staff seats */}
            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardHeader className="pb-4 pt-6 px-6 flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-semibold text-slate-800">RBAC · staff seats</CardTitle>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full text-sm px-4 shadow-sm h-8">
                  Invite staff
                </Button>
              </CardHeader>
              <CardContent className="px-6 pb-6">
                <div className="space-y-0 divide-y divide-slate-100">
                  {[
                    { role: 'Bookkeeper', desc: 'Members & forms', count: 3 },
                    { role: 'Loan Officer', desc: 'Validation & limits', count: 2 },
                    { role: 'Cashier', desc: 'Disbursements & ledger', count: 4 },
                    { role: 'Sales Account Officer', desc: 'Support & payments', count: 5 },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-4">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">{item.role}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                      </div>
                      <div className="flex items-center gap-6">
                        <span className="text-sm font-medium text-blue-600">{item.count} active</span>
                        <button className="text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors">
                          Manage
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Disputes & e-KYC overrides */}
            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardHeader className="pb-4 pt-6 px-6">
                <CardTitle className="text-lg font-semibold text-slate-800">Disputes & e-KYC overrides</CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-6 space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Liza Aquino · LN-2033</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Disputed payment of ₱4,500.00</p>
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5 shadow-sm h-9">
                    Review
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Pedro Lim · KYC</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Selfie liveness failed twice</p>
                  </div>
                  <Button variant="outline" className="rounded-full px-5 font-medium border-slate-200 shadow-sm h-9">
                    Override
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Ana Reyes · Re-application</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Instant re-app eligible</p>
                  </div>
                  <Button variant="outline" className="rounded-full px-5 font-medium border-slate-200 shadow-sm h-9">
                    Approve
                  </Button>
                </div>
              </CardContent>
            </Card>

          </div>

          {/* Fourth Row: Audit log */}
          <Card className="shadow-sm border-slate-200 rounded-2xl mb-8">
            <CardHeader className="pb-4 pt-6 px-6 border-b border-transparent">
              <CardTitle className="text-lg font-semibold text-slate-800">Audit log</CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              <div className="space-y-1">
                {[
                  { date: '2026-04-17 11:42', user: 'branch_manager', action: 'Updated interest rate (1.5% → 1.25%)' },
                  { date: '2026-04-17 10:30', user: 'loan_officer', action: 'Approved loan LN-2033' },
                  { date: '2026-04-17 09:15', user: 'cashier', action: 'Disbursed ₱25,000 to Liza Aquino' },
                  { date: '2026-04-16 17:02', user: 'bookkeeper', action: 'Classified Juan Dela Cruz → Associate' },
                  { date: '2026-04-16 16:00', user: 'system', action: 'Nightly backup completed' },
                ].map((log, i) => (
                  <div key={i} className="flex items-center py-4 border-b border-slate-50 last:border-0 group hover:bg-slate-50/50 rounded-lg px-2 -mx-2 transition-colors">
                    <div className="w-40 text-sm text-slate-500">{log.date}</div>
                    <div className="w-40">
                      <Badge variant="secondary" className="bg-blue-50 text-blue-600 hover:bg-blue-100 font-medium font-mono text-xs px-2.5 py-0.5 rounded-md">
                        {log.user}
                      </Badge>
                    </div>
                    <div className="flex-1 text-sm text-slate-800">{log.action}</div>
                    <div className="w-20 text-right">
                      <button className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                        Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}