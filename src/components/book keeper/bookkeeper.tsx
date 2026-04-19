import React, { useState } from 'react';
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
  ChevronDown
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function BookkeeperDashboard() {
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
            <Users className="w-5 h-5" />
            Manage Members
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <UserCheck className="w-5 h-5" />
            Classify Members
          </a>
          <a href="#" className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
            <FileText className="w-5 h-5" />
            Membership Forms
          </a>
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
            <h1 className="text-3xl font-semibold text-slate-900">Bookkeeper</h1>
            <p className="text-slate-500 mt-1">Membership records & classification</p>
          </div>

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

          {/* Member Directory Table */}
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
                  {[
                    { id: 'M-1042', name: 'Maria Santos', type: 'Regular', status: 'Active', joined: '2021-03-14' },
                    { id: 'M-1043', name: 'Juan Dela Cruz', type: 'Associate', status: 'Pending KYC', joined: '2026-04-10' },
                    { id: 'M-1044', name: 'Ana Reyes', type: 'Regular', status: 'Active', joined: '2022-08-02' },
                    { id: 'M-1045', name: 'Pedro Lim', type: 'Associate', status: 'PMES Pending', joined: '2026-04-12' },
                    { id: 'M-1046', name: 'Liza Aquino', type: 'Regular', status: 'Active', joined: '2019-11-23' },
                    { id: 'M-1047', name: 'Mark Villanueva', type: 'Associate', status: 'Awaiting Validation', joined: '2026-04-15' },
                  ].map((member) => (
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
                          member.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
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

          {/* Bottom Grid: Awaiting Classification & Form Intake */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            
            {/* Awaiting Classification */}
            <Card className="shadow-sm border-slate-200 rounded-2xl">
              <CardHeader className="pb-4 pt-6 px-6">
                <CardTitle className="text-lg font-semibold text-slate-800">Awaiting classification</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 px-6 pb-6">
                {[
                  { name: 'Juan Dela Cruz', id: 'M-1043', date: '2026-04-10' },
                  { name: 'Pedro Lim', id: 'M-1045', date: '2026-04-12' },
                  { name: 'Mark Villanueva', id: 'M-1047', date: '2026-04-15' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm hover:border-blue-100 transition-colors">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">{item.name}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{item.id} • joined {item.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-normal hover:bg-slate-200">
                        Associate
                      </Badge>
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full text-sm px-4 shadow-sm">
                        Promote to Regular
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
                {[
                  { title: 'Application Form #A-882', status: 'Awaiting review', statusColor: 'bg-orange-50 text-orange-600' },
                  { title: 'Application Form #A-881', status: 'Filed', statusColor: 'bg-emerald-50 text-emerald-600' },
                  { title: 'Application Form #A-880', status: 'Filed', statusColor: 'bg-emerald-50 text-emerald-600' }
                ].map((item, i) => (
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
        </div>
      </main>
    </div>
  );
}