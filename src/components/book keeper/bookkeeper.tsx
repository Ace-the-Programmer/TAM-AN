import React, { useState, useEffect } from 'react';
import logo from '@/assets/logo.png';
import { 
  Home, 
  Users, 
  UserCheck, 
  FileText, 
  ClipboardCheck,
  ClipboardList,
  BookOpen,
  Bell, 
  Menu,
  X,
  ChevronDown,
  CheckCircle2,
  XCircle,
  ShieldAlert
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function BookkeeperDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    document.title = "Bookkeeper - TAM-AN BMPC";
  }, []);
  const [hasApprovedApp, setHasApprovedApp] = useState(false);
  const [paidShareCapital, setPaidShareCapital] = useState(0);

  useEffect(() => {
    const checkStatus = () => {
      setHasApprovedApp(localStorage.getItem('applicationStatus') === 'approved');
      const paid = localStorage.getItem('paidShareCapital');
      if (paid) setPaidShareCapital(Number(paid));
    };
    checkStatus();
    window.addEventListener('storage', checkStatus);
    const interval = setInterval(checkStatus, 1000);
    return () => {
      window.removeEventListener('storage', checkStatus);
      clearInterval(interval);
    };
  }, []);
  
  const todayDate = new Date().toISOString().split('T')[0];

  let memberDirectory: any[] = [];
  if (hasApprovedApp) {
    memberDirectory = [
      { id: 'M-1048', name: 'Ace Cumbe', type: 'Associate', status: 'Approved by Loan Officer', joined: todayDate },
      { id: 'M-1049', name: 'Doctor Chopper', type: 'Associate', status: 'Approved by Loan Officer', joined: todayDate }
    ];
  }

  let awaitingClassificationList: any[] = [];
  if (hasApprovedApp) {
    awaitingClassificationList = [
      { name: 'Ace Cumbe', id: 'M-1048', date: todayDate },
      { name: 'Doctor Chopper', id: 'M-1049', date: todayDate }
    ];
  }

  let formIntakeList: any[] = [];
  if (hasApprovedApp) {
    formIntakeList = [
      { title: 'Application Form - Ace Cumbe', status: 'Approved by Loan Officer', statusColor: 'bg-emerald-50 text-emerald-600' },
      { title: 'Application Form - Doctor Chopper', status: 'Approved by Loan Officer', statusColor: 'bg-emerald-50 text-emerald-600' }
    ];
  }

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
          <button onClick={() => setActiveTab('manageMembers')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'manageMembers' ? 'bg-blue-100 text-blue-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
            <Users className="w-5 h-5" />
            Manage Members
          </button>
          <button onClick={() => setActiveTab('classifyMembers')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'classifyMembers' ? 'bg-blue-100 text-blue-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
            <UserCheck className="w-5 h-5" />
            Classify Members
          </button>
          <button onClick={() => setActiveTab('membershipForms')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'membershipForms' ? 'bg-blue-100 text-blue-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
            <FileText className="w-5 h-5" />
            Membership Forms
          </button>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <ClipboardList className="w-5 h-5" />
            Progress Tracker
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <BookOpen className="w-5 h-5" />
            Records & Reports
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
            <button className="text-slate-400 hover:text-slate-600">
            <Bell className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-3 bg-white border border-slate-200 py-2 px-4 rounded-full cursor-pointer hover:bg-slate-50 transition-colors shadow-sm">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
              <UserCheck className="w-4 h-4" />
            </div>
            <span className="font-medium text-sm text-slate-700">Bookkeeper</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-8 pt-4">
          
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-slate-900">
              {activeTab === 'overview' ? 'Bookkeeper Overview' : 
               activeTab === 'manageMembers' ? 'Manage Members' : 
               activeTab === 'classifyMembers' ? 'Classify Members' : 
               'Membership Forms'}
            </h1>
            <p className="text-slate-500 mt-1">
              {activeTab === 'overview' ? 'Membership records & classification overview' : 
               activeTab === 'manageMembers' ? 'Directory of all active and pending members' : 
               activeTab === 'classifyMembers' ? 'Verify requirements and promote associate members' : 
               'Intake of new membership forms and KYC data'}
            </p>
          </div>

          {activeTab === 'overview' && (
            <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Active Members</p>
                  <h3 className="text-3xl font-semibold text-slate-900">1,284</h3>
                </div>
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-sm">
                  <Users className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Pending Classifica...</p>
                  <h3 className="text-3xl font-semibold text-slate-900">12</h3>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                  <UserCheck className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">New Forms Today</p>
                  <h3 className="text-3xl font-semibold text-slate-900">6</h3>
                </div>
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                  <FileText className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Records Updated</p>
                  <h3 className="text-3xl font-semibold text-slate-900">34</h3>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                  <ClipboardCheck className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>
          </div>
            </>
          )}

          {activeTab === 'manageMembers' && (
          <Card className="mb-8 shadow-sm border-slate-200 rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between py-5 px-6 border-b border-transparent">
              <CardTitle className="text-lg font-semibold text-slate-800">Member directory</CardTitle>
              <Button variant="outline" className="text-sm font-medium rounded-full px-5">Export CSV</Button>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-transparent hover:bg-transparent border-slate-100">
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Member ID</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Name</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Type</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Joined</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {memberDirectory.map((member) => (
                    <TableRow key={member.id} className="hover:bg-slate-50/80 transition-colors border-slate-100">
                      <TableCell className="px-6 py-4 text-sm text-slate-600">{member.id}</TableCell>
                      <TableCell className="px-6 py-4 text-sm font-medium text-slate-900">{member.name}</TableCell>
                      <TableCell className="px-6 py-4">
                        <Badge variant="secondary" className={`font-normal ${member.type === 'Regular' ? 'bg-blue-50 text-blue-600 hover:bg-blue-100' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                          {member.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <Badge variant="outline" className={`border-0 font-medium ${
                          (member.status === 'Active' || member.status === 'Approved by Loan Officer') ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                        }`}>
                          {member.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-sm text-slate-600">{member.joined}</TableCell>
                      <TableCell className="px-6 py-4 text-sm font-semibold text-right text-slate-700 cursor-pointer hover:text-slate-900 hover:underline">
                        Open
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          )}

          {activeTab === 'membershipForms' && (
            <Card className="mb-8 shadow-sm border-slate-200 rounded-2xl">
              <CardHeader className="pb-4 pt-6 px-6">
                <CardTitle className="text-lg font-semibold text-slate-800">Membership form intake</CardTitle>
                <p className="text-sm text-slate-500 mt-1">Review and process submitted membership applications.</p>
              </CardHeader>
              <CardContent className="space-y-4 px-6 pb-6 mt-4">
                {formIntakeList.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm hover:border-blue-100 transition-colors">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <span className="text-md font-semibold text-slate-900">{item.title}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="outline" className={`border-0 font-medium ${item.statusColor}`}>
                        {item.status}
                      </Badge>
                      <Button variant="outline" className="text-sm rounded-full bg-white">View Details</Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            
            {/* Awaiting Classification */}
            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardHeader className="pb-4 pt-6 px-6">
                <CardTitle className="text-lg font-semibold text-slate-800">Awaiting classification</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 px-6 pb-6">
                {awaitingClassificationList.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm hover:border-blue-100 transition-colors">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">{item.name}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{item.id} • joined {item.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-normal hover:bg-slate-200">
                        Associate
                      </Badge>
                      <Button onClick={() => setActiveTab('classifyMembers')} className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium rounded-full text-sm px-4 shadow-sm">
                        Review Details
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Membership Form Intake */}
            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardHeader className="pb-4 pt-6 px-6">
                <CardTitle className="text-lg font-semibold text-slate-800">Membership form intake</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 px-6 pb-6">
                {formIntakeList.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm hover:border-blue-100 transition-colors">
                    <span className="text-sm font-medium text-slate-800">{item.title}</span>
                    <Badge variant="outline" className={`border-0 font-medium ${item.statusColor}`}>
                      {item.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

          </div>
          )}

          {activeTab === 'classifyMembers' && (
            <div className="space-y-6">
              {!hasApprovedApp ? (
                <Card className="shadow-sm border-slate-200 rounded-2xl p-12 text-center">
                  <UserCheck className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-700">No applicants pending</h3>
                  <p className="text-slate-500 mt-1">There are no approved associate members ready for classification.</p>
                </Card>
              ) : (
                <div className="space-y-8 mb-8">
                  {[
                    { id: 'M-1048', name: 'Ace Cumbe', pmesWatched: true, paid: paidShareCapital >= 5000 },
                    { id: 'M-1049', name: 'Doctor Chopper', pmesWatched: false, paid: true }
                  ].map(m => (
                    <Card key={m.id} className="shadow-sm border-slate-200 rounded-2xl overflow-hidden">
                      <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-5 flex flex-row items-center justify-between">
                        <div>
                          <CardTitle className="text-xl font-bold text-slate-800">{m.name}</CardTitle>
                          <p className="text-sm text-slate-500 mt-1">ID: {m.id} • Associate Member</p>
                        </div>
                        <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-0 font-medium px-3 py-1">Approved by Loan Officer</Badge>
                      </CardHeader>
                      <CardContent className="p-6">
                        <h4 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">Classification Requirements Checklist</h4>
                        <div className="space-y-3 mb-8">
                          <div className={`flex items-center justify-between p-4 rounded-xl border ${m.paid ? 'border-emerald-100 bg-emerald-50/50' : 'border-orange-100 bg-orange-50/30'}`}>
                            <div className="flex items-center gap-3">
                              {m.paid ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-orange-500" />}
                              <span className="font-medium text-slate-800">Initial Share Capital (₱5,000.00)</span>
                            </div>
                            <Badge className={m.paid ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-0 shadow-none' : 'bg-orange-100 text-orange-700 hover:bg-orange-100 border-0 shadow-none font-medium'}>
                              {m.paid ? 'Paid' : 'Pending'}
                            </Badge>
                          </div>
                          
                          <div className="flex items-center justify-between p-4 rounded-xl border border-emerald-100 bg-emerald-50/50">
                            <div className="flex items-center gap-3">
                              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                              <span className="font-medium text-slate-800">Government ID & KYC Verification</span>
                            </div>
                            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-0 shadow-none">Verified</Badge>
                          </div>

                          {m.pmesWatched ? (
                            <div className="flex items-center justify-between p-4 rounded-xl border border-emerald-100 bg-emerald-50/50">
                              <div className="flex items-center gap-3">
                                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                <span className="font-medium text-slate-800">Pre-Membership Education Seminar (PMES)</span>
                              </div>
                              <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-0 shadow-none">Watched</Badge>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between p-4 rounded-xl border border-orange-100 bg-orange-50/30">
                              <div className="flex items-center gap-3">
                                <XCircle className="w-5 h-5 text-orange-500" />
                                <span className="font-medium text-slate-800">Pre-Membership Education Seminar (PMES)</span>
                              </div>
                              <Badge variant="outline" className="bg-orange-100 text-orange-700 hover:bg-orange-100 border-0 shadow-none font-medium">Not Watched</Badge>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-6 border-t border-slate-100 gap-4">
                          {m.pmesWatched && m.paid ? (
                            <>
                              <div className="max-w-md">
                                <p className="text-sm text-emerald-600 font-medium flex items-center gap-2 mb-1">
                                  <CheckCircle2 className="w-4 h-4" />
                                  Ready for promotion
                                </p>
                                <p className="text-xs text-slate-500 leading-relaxed">This member has successfully completed all necessary statutory requirements and is ready.</p>
                              </div>
                              <Button 
                                onClick={() => {
                                  if (m.name === 'Ace Cumbe') {
                                    localStorage.setItem('memberClassification', 'Regular');
                                    window.dispatchEvent(new Event('storage'));
                                    alert('Successfully promoted Ace Cumbe to Regular Member!');
                                  }
                                }}
                                className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-6 font-medium shadow-sm whitespace-nowrap"
                              >
                                Promote to Regular
                              </Button>
                            </>
                          ) : (
                            <>
                              <div className="max-w-md">
                                <p className="text-sm text-red-500 font-medium flex items-center gap-2 mb-1">
                                  <ShieldAlert className="w-4 h-4" />
                                  Cannot promote member
                                </p>
                                <p className="text-xs text-slate-500 leading-relaxed">The associate member must complete the PMES orientation video requirement before they can be officially classified as a Regular Member.</p>
                              </div>
                              <Button disabled className="bg-slate-200 hover:bg-slate-200 text-slate-400 opacity-80 cursor-not-allowed rounded-full px-8 py-6 font-medium shadow-none whitespace-nowrap">
                                Promote to Regular
                              </Button>
                            </>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}