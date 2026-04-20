import React, { useState, useEffect } from 'react';
import logo from '@/assets/logo.png';
import { 
  Home, 
  ClipboardList, 
  TrendingUp, 
  ShieldCheck, 
  Bell, 
  Menu,
  X,
  UserCircle, 
  ChevronDown,
  Clipboard,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Check
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function LoanOfficerDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    document.title = "Loan Officer - TAM-AN BMPC";
  }, []);
  
  const initialQueue = [
    { id: '1', name: 'Ace Cumbe', detail: 'Associate Member Application', time: '2026-04-19 14:30' },
    { id: '2', name: 'Pedro Lim', detail: 'PMES completion check', time: '2026-04-17 10:02' },
    { id: '3', name: 'Mark Villanueva', detail: 'Pre-approve credit limit', time: '2026-04-17 11:30' }
  ];
  const [validationQueue, setValidationQueue] = useState(initialQueue);

  useEffect(() => {
    // Force reset on mount for presentation/defense purposes
    localStorage.setItem('validationQueue', JSON.stringify(initialQueue));
    setValidationQueue(initialQueue);
    const handleStorageChange = () => {
      const saved = localStorage.getItem('validationQueue');
      if (saved) {
        setValidationQueue(JSON.parse(saved));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    // Also periodically check in case same tab updates it
    const interval = setInterval(() => {
       const saved = localStorage.getItem('validationQueue');
       if (saved) {
         setValidationQueue(JSON.parse(saved));
       }
    }, 2000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const handleApprove = (id: string) => {
    localStorage.setItem("applicationStatus", "approved");
    const updated = validationQueue.filter((item: any) => item.id !== id);
    setValidationQueue(updated);
    localStorage.setItem('validationQueue', JSON.stringify(updated));
  };

  const handleReject = (id: string) => {
    localStorage.setItem("applicationStatus", "rejected");
    const updated = validationQueue.filter((item: any) => item.id !== id);
    setValidationQueue(updated);
    localStorage.setItem('validationQueue', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden" 
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR (Updated Design, Kept Loan Officer Content) */}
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
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'overview' ? 'bg-blue-100 text-blue-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
          >
            <Home className="w-5 h-5" />
            Overview
          </button>
          <button
            onClick={() => setActiveTab('validationQueue')} 
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'validationQueue' ? 'bg-blue-100 text-blue-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
          >
            <ClipboardList className="w-5 h-5" />
            Validation Queue
          </button>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <TrendingUp className="w-5 h-5" />
            Pre-Approve Limits
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <ShieldCheck className="w-5 h-5" />
            Eligibility Checks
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
            <span className="font-medium text-sm text-slate-700">Loan Officer</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-8 pt-4">
          
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-slate-900">
              {activeTab === 'validationQueue' ? 'Validation Queue' : 'Loan Officer'}
            </h1>
            <p className="text-slate-500 mt-1">
              {activeTab === 'validationQueue' ? 'Pending member validation tasks' : 'Validate submissions & set credit limits'}
            </p>
          </div>

          {activeTab === 'overview' && (
            <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">In Validation Queue</p>
                  <h3 className="text-3xl font-semibold text-slate-900">{validationQueue.length}</h3>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                  <Clipboard className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Pending Approvals</p>
                  <h3 className="text-3xl font-semibold text-slate-900">1</h3>
                </div>
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-sm">
                  <ShieldAlert className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Approved This Week</p>
                  <h3 className="text-3xl font-semibold text-slate-900">18</h3>
                </div>
                <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Avg. Pre-Approve Limit</p>
                  <h3 className="text-3xl font-semibold text-slate-900">₱62,000.00</h3>
                </div>
                <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-600">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Member Validation Queue */}
          <Card className="mb-8 shadow-sm border-slate-200 rounded-2xl">
            <CardHeader className="pb-4 pt-6 px-6 cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => setActiveTab('validationQueue')}>
              <CardTitle className="text-lg font-semibold text-slate-800">Member validation queue</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 px-6 pb-6">
              {validationQueue.length === 0 ? (
                <p className="text-sm text-slate-500 py-4 text-center">No validation tasks pending.</p>
              ) : (
                validationQueue.slice(0, 3).map((item: any) => (
                <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-slate-200 bg-white shadow-sm gap-4">
                  <div>
                    <h4 className="text-base font-semibold text-slate-900">{item.name}</h4>
                    <p className="text-sm text-slate-500 mt-0.5">{item.detail} · submitted {item.time}</p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0 mt-2 sm:mt-0">
                    <button onClick={() => handleReject(item.id)} className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                      <XCircle className="w-4 h-4 text-slate-400" />
                      Reject
                    </button>
                    <Button onClick={() => handleApprove(item.id)} className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5 flex items-center gap-2 shadow-sm whitespace-nowrap">
                      <Check className="w-4 h-4" />
                      Approve
                    </Button>
                  </div>
                </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Loan applications awaiting decision */}
          <Card className="mb-8 shadow-sm border-slate-200 rounded-2xl">
            <CardHeader className="pb-0 pt-6 px-6 border-b border-transparent">
              <CardTitle className="text-lg font-semibold text-slate-800 mb-4">Loan applications awaiting decision</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-transparent hover:bg-transparent border-slate-100">
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Loan ID</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Member</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Principal / Rate</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { id: 'LN-2031', name: 'Maria Santos', amount: '₱50,000.00', rate: '1.5%', status: 'Active', statusType: 'active' },
                    { id: 'LN-2032', name: 'Ana Reyes', amount: '₱30,000.00', rate: '1.5%', status: 'Fully Paid', statusType: 'paid' },
                    { id: 'LN-2033', name: 'Liza Aquino', amount: '₱100,000.00', rate: '1.25%', status: 'Active', statusType: 'active' },
                    { id: 'LN-2034', name: 'Mark Villanueva', amount: '₱15,000.00', rate: '1.5%', status: 'Pending Approval', statusType: 'pending' },
                  ].map((loan) => (
                    <TableRow key={loan.id} className="hover:bg-slate-50/80 transition-colors border-slate-100">
                      <TableCell className="px-6 py-4 text-sm text-slate-600">{loan.id}</TableCell>
                      <TableCell className="px-6 py-4 text-sm font-medium text-slate-900">{loan.name}</TableCell>
                      <TableCell className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-medium text-slate-900">{loan.amount}</span>
                          <span className="text-sm text-slate-500">{loan.rate}</span>
                        </div>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <Badge variant="outline" className={`border-0 font-medium ${
                          loan.statusType === 'active' ? 'bg-emerald-50 text-emerald-600' : 
                          loan.statusType === 'pending' ? 'bg-orange-50 text-orange-600' : 
                          'bg-slate-100 text-slate-600'
                        }`}>
                          {loan.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-sm font-semibold text-right text-slate-700 cursor-pointer hover:text-slate-900 hover:underline">
                        Review
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
            </>
          )}

          {activeTab === 'validationQueue' && (
          <Card className="mb-8 shadow-sm border-slate-200 rounded-2xl">
            <CardHeader className="pb-4 pt-6 px-6">
              <CardTitle className="text-lg font-semibold text-slate-800">Member validation queue</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 px-6 pb-6">
              {validationQueue.length === 0 ? (
                <p className="text-sm text-slate-500 py-4 text-center">No validation tasks pending.</p>
              ) : (
                validationQueue.map((item: any) => (
                <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-slate-200 bg-white shadow-sm gap-4 transition-all hover:border-slate-300">
                  <div>
                    <h4 className="text-base font-semibold text-slate-900">{item.name}</h4>
                    <p className="text-sm text-slate-500 mt-0.5">{item.detail} · submitted {item.time}</p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0 mt-2 sm:mt-0">
                    <button onClick={() => handleReject(item.id)} className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                      <XCircle className="w-4 h-4 text-slate-400" />
                      Reject
                    </button>
                    <Button onClick={() => handleApprove(item.id)} className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5 flex items-center gap-2 shadow-sm whitespace-nowrap">
                      <Check className="w-4 h-4" />
                      Approve
                    </Button>
                  </div>
                </div>
                ))
              )}
            </CardContent>
          </Card>
          )}

        </div>
      </main>
    </div>
  );
}
