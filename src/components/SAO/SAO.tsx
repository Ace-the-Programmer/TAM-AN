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
  const [hasRegularMember, setHasRegularMember] = useState(() => localStorage.getItem('memberClassification') === 'Regular');
  const [hasGrantedLimit, setHasGrantedLimit] = useState(() => localStorage.getItem('preApprovedLimit') !== null);

  React.useEffect(() => {
    const handleStorageChange = () => {
      setHasRegularMember(localStorage.getItem('memberClassification') === 'Regular');
      setHasGrantedLimit(localStorage.getItem('preApprovedLimit') !== null);
    };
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
          <button onClick={() => setActiveTab('preApprovedLimits')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'preApprovedLimits' ? 'bg-blue-100 text-blue-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
            <TrendingUp className="w-5 h-5" />
            Credit Limits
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
            <span className="font-medium text-sm text-slate-700">Sales Account Officer</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-8 pt-4">
          
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-slate-900">
              {activeTab === 'overview' ? 'Sales Account Officer' : 'Pre-approved Credit Limits'}
            </h1>
            <p className="text-slate-500 mt-1">
              {activeTab === 'overview' ? 'Real-time support & payment validation' : 'Manage and issue pre-approved loan limits to regular members'}
            </p>
          </div>

          {activeTab === 'preApprovedLimits' && (
            <div className="space-y-6 flex-1">
              {!hasRegularMember ? (
                <Card className="shadow-sm border-slate-200 rounded-2xl p-12 text-center">
                  <TrendingUp className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-700">No Eligible Members</h3>
                  <p className="text-slate-500 mt-1">There are no newly classified regular members needing credit limit assignments right now.</p>
                </Card>
              ) : (
                <Card className="shadow-sm border-slate-200 rounded-2xl overflow-hidden mb-8">
                  <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-5 flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-xl font-bold text-slate-800">Ace Cumbe</CardTitle>
                      <p className="text-sm text-slate-500 mt-1">ID: M-1048 • Regular Member</p>
                    </div>
                    {hasGrantedLimit ? (
                      <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-0 font-medium px-3 py-1">Limit Granted</Badge>
                    ) : (
                      <Badge variant="outline" className="bg-blue-50 text-blue-600 border-0 font-medium px-3 py-1">Eligible for Review</Badge>
                    )}
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">Member Financial Profile</h4>
                        <div className="space-y-3 mb-4">
                          <div className="flex justify-between items-center text-sm p-3 rounded-lg border border-slate-100">
                            <span className="text-slate-500 font-medium">Initial Share Capital</span>
                            <span className="font-semibold text-slate-900">₱5,000.00</span>
                          </div>
                          <div className="flex justify-between items-center text-sm p-3 rounded-lg border border-slate-100">
                            <span className="text-slate-500 font-medium">System Recommendation</span>
                            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-0 shadow-none">Low Risk (Max ₱50k)</Badge>
                          </div>
                        </div>
                      </div>

                      <div className="w-full md:w-auto p-6 bg-slate-50 rounded-2xl border border-slate-100 min-w-[300px]">
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Issue Credit Limit</p>
                        <div className="text-4xl font-bold text-slate-900 mb-6">₱50,000</div>
                        {hasGrantedLimit ? (
                          <Button disabled className="w-full py-6 bg-emerald-100 text-emerald-700 hover:bg-emerald-100 font-semibold shadow-none rounded-full text-sm">
                            <CheckCircle2 className="w-4 h-4 mr-2" />
                            Pre-approved Limit Issued
                          </Button>
                        ) : (
                          <Button 
                            onClick={() => {
                              localStorage.setItem('preApprovedLimit', '50000');
                              window.dispatchEvent(new Event('storage'));
                              setHasGrantedLimit(true);
                              alert('Successfully granted pre-approved credit limit!');
                            }} 
                            className="w-full py-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full text-sm shadow-sm"
                          >
                            Grant ₱50k Limit
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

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
        </div>
      </main>
    </div>
  );
}