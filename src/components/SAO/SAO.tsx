import React, { useState } from 'react';
import logo from '@/assets/logo.png';
import { 
  Home, 
  MessageCircle, 
  ShieldCheck, 
  Headphones,
  Bell, 
  Menu,
  X,
  UserCircle, 
  ChevronDown,
  Sparkles,
  CheckCircle2,
  TrendingUp
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function SalesAccountOfficerDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  React.useEffect(() => {
    document.title = "Sales Account Officer - TAM-AN BMPC";
  }, []);
  const [hasRegularMember, setHasRegularMember] = useState(false);
  const [hasGrantedLimit, setHasGrantedLimit] = useState(false);

  const adminEmail = typeof window !== 'undefined' ? localStorage.getItem('adminEmail') : null;
  const isSAO2 = adminEmail === 'sao2@gmail.com';
  const headerTitle = isSAO2 ? 'Sales Account Officer 2' : 'Sales Account Officer';

  React.useEffect(() => {
    const handleStorageChange = () => {
      setHasRegularMember(localStorage.getItem('memberClassification') === 'Regular');
      setHasGrantedLimit(localStorage.getItem('preApprovedLimit') !== null);
    };
    handleStorageChange();
    window.addEventListener('storage', handleStorageChange);
    const interval = setInterval(handleStorageChange, 1000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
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
          <button onClick={() => setActiveTab('overview')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'overview' ? 'bg-blue-100 text-blue-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
            <Home className="w-5 h-5" />
            Overview
          </button>

          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <MessageCircle className="w-5 h-5" />
            Chat
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <ShieldCheck className="w-5 h-5" />
            Payment Validation
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <Headphones className="w-5 h-5" />
            My Tickets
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
            <span className="font-medium text-sm text-slate-700">{headerTitle}</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-8 pt-4">
          
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-slate-900">
              {headerTitle}
            </h1>
            <p className="text-slate-500 mt-1">
              Real-time support & payment validation
            </p>
          </div>



          {activeTab === 'overview' && (
          <div className="space-y-6">
          {/* Stats Cards - 2x2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="grid grid-cols-2 gap-6">
              <Card className="shadow-sm border-slate-200 rounded-2xl">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Open Tickets</p>
                    <h3 className="text-3xl font-semibold text-slate-900">3</h3>
                  </div>
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-sm">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-slate-200 rounded-2xl">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Avg. Response</p>
                    <h3 className="text-3xl font-semibold text-slate-900">2m 14s</h3>
                  </div>
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                    <Sparkles className="w-6 h-6" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Card className="shadow-sm border-slate-200 rounded-2xl">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Payments To Validate</p>
                    <h3 className="text-3xl font-semibold text-slate-900">9</h3>
                  </div>
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-700">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-slate-200 rounded-2xl">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Resolved Today</p>
                    <h3 className="text-3xl font-semibold text-slate-900">27</h3>
                  </div>
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-700">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Bottom Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Active Conversations (Takes up 2 columns) */}
            <Card className="lg:col-span-2 shadow-sm border-slate-200 rounded-2xl h-fit">
              <CardHeader className="pb-4 pt-6 px-6">
                <CardTitle className="text-lg font-semibold text-slate-800">Active conversations</CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-6">
                <div className="space-y-0 divide-y divide-slate-100">
                  {[
                    { 
                      initials: 'MS', 
                      name: 'Maria Santos', 
                      issue: 'Loan balance mismatch', 
                      priority: 'High', 
                      priorityColor: 'bg-red-50 text-red-600',
                      time: '10 min ago',
                      avatarBg: 'bg-blue-100 text-blue-600'
                    },
                    { 
                      initials: 'AR', 
                      name: 'Ana Reyes', 
                      issue: 'How to update mobile number?', 
                      priority: 'Low', 
                      priorityColor: 'bg-slate-100 text-slate-600',
                      time: '1 hr ago',
                      avatarBg: 'bg-cyan-100 text-cyan-600'
                    },
                    { 
                      initials: 'PL', 
                      name: 'Pedro Lim', 
                      issue: 'PMES video not loading', 
                      priority: 'Medium', 
                      priorityColor: 'bg-orange-50 text-orange-600',
                      time: '2 hr ago',
                      avatarBg: 'bg-indigo-100 text-indigo-600'
                    }
                  ].map((conv, i) => (
                    <div key={i} className="flex items-center justify-between py-4 group">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${conv.avatarBg}`}>
                          {conv.initials}
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{conv.name}</h4>
                          <p className="text-sm text-slate-500 mt-0.5">{conv.issue}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge variant="outline" className={`border-0 font-medium ${conv.priorityColor}`}>
                          {conv.priority}
                        </Badge>
                        <span className="text-sm text-slate-400 w-20 text-right">{conv.time}</span>
                        <Button variant="outline" className="rounded-full px-5 font-medium text-sm border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900">
                          Open
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Payments to validate (Takes up 1 column) */}
            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardHeader className="pb-4 pt-6 px-6">
                <CardTitle className="text-lg font-semibold text-slate-800">Payments to validate</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 px-6 pb-6">
                {[
                  { name: 'Maria Santos', type: 'Loan Payment', method: 'QR', amount: '₱4,500.00', date: '2026-04-17' },
                  { name: 'Juan Dela Cruz', type: 'Membership Fee', method: 'QR', amount: '₱600.00', date: '2026-04-16' },
                  { name: 'Ana Reyes', type: 'Share Capital', method: 'QR', amount: '₱1,000.00', date: '2026-04-16' },
                  { name: 'Pedro Lim', type: 'Membership Fee', method: 'QR', amount: '₱600.00', date: '2026-04-15' }
                ].map((payment, i) => (
                  <div key={i} className="p-4 rounded-xl border border-slate-100 bg-white shadow-sm hover:border-blue-100 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">{payment.name}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">{payment.type} · {payment.method}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-slate-900">{payment.amount}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{payment.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-50">
                      <Button variant="ghost" className="text-sm font-medium text-slate-600 hover:text-slate-900 px-4 h-9">
                        Flag
                      </Button>
                      <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-full h-9 shadow-sm">
                        Validate
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

          </div>
          </div>
          )}
        </div>
      </main>
    </div>
  );
}