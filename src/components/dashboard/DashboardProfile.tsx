import { Camera, ShieldCheck, CheckCircle2, User, Calendar, Heart, Briefcase, Phone, MapPin, Pencil } from "lucide-react";
import { useState, useEffect } from "react";

export function DashboardProfile() {
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('taman_current_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const fullName = currentUser ? `${currentUser.firstName || "New"} ${currentUser.lastName || "Member"}` : "Guest Account";
  const initials = currentUser ? `${(currentUser.firstName?.[0] || "N").toUpperCase()}${(currentUser.lastName?.[0] || "M").toUpperCase()}` : "G";

  return (
    <div className="flex-1 flex flex-col bg-background h-full overflow-y-auto w-full">
      {/* Top Banner */}
      <div className="h-32 bg-[#4b6bfb] w-full shrink-0" />
      
      {/* Profile Info */}
      <div className="px-6 relative pb-12 lg:pb-8 max-w-2xl mx-auto w-full">
        <div className="flex flex-col items-center -mt-16">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-white flex items-center justify-center text-[#3b82f6] font-bold text-4xl shadow-md border-[6px] border-white text-center">
              {initials}
            </div>
            <button className="absolute bottom-1 right-1 w-10 h-10 bg-[#3b82f6] rounded-full border-4 border-white flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          
          <h1 className="text-2xl font-bold mt-4">{fullName}</h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">Member ID &bull; TBM-2026-00118</p>
          
          <div className="flex items-center gap-3 mt-4">
            <span className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-[11px] font-bold border border-amber-200 uppercase tracking-wide">
              <ShieldCheck className="w-4 h-4" />
              Associate Member
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-600 rounded-full text-[11px] font-bold border border-green-200 uppercase tracking-wide">
              <CheckCircle2 className="w-4 h-4" />
              KYC Verified
            </span>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="border border-border rounded-xl p-4 text-center bg-card shadow-sm">
            <p className="text-lg font-bold text-foreground">₱5,000</p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1 font-bold">Share Capital</p>
          </div>
          <div className="border border-border rounded-xl p-4 text-center bg-card shadow-sm">
            <p className="text-lg font-bold text-foreground">₱2,340</p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1 font-bold">Savings</p>
          </div>
          <div className="border border-border rounded-xl p-4 text-center bg-card shadow-sm">
            <p className="text-lg font-bold text-foreground">Jan 2026</p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1 font-bold">Member Since</p>
          </div>
        </div>

        {/* Data Sections */}
        <div className="mt-8 space-y-8">
          <Section title="Personal Information">
            <InfoRow icon={User} label="Full Name" value={fullName} />
            <InfoRow icon={Calendar} label="Date of Birth" value="March 12, 1995" />
            <InfoRow icon={Heart} label="Civil Status" value="Married" />
            <InfoRow icon={Briefcase} label="Occupation" value="Farmer · Self-employed" isLast />
          </Section>

          <Section title="Contact Information">
            <InfoRow icon={Phone} label="Mobile Number" value={currentUser?.phone ? `+63 ${currentUser.phone}` : "+63 917 123 4567"} />
            <InfoRow icon={MapPin} label="Home Address" value="Purok 3, Banaue, Ifugao" isLast />
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-3 px-2">{title}</h2>
      <div className="border border-border rounded-2xl bg-card overflow-hidden shadow-sm">
        {children}
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value, isLast }: { icon: any; label: string; value: string; isLast?: boolean }) {
  return (
    <div className={`p-4 flex items-center justify-between group ${!isLast ? "border-b border-border" : ""}`}>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-[#eff6ff] flex items-center justify-center text-[#3b82f6] shrink-0">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
          <p className="text-sm font-bold text-foreground mt-0.5">{value}</p>
        </div>
      </div>
      <button className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-colors">
        <Pencil className="w-4 h-4 text-muted-foreground opacity-60" />
      </button>
    </div>
  );
}
