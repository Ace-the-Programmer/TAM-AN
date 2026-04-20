import { Key, Bell, Heart, Headphones, Info, ChevronRight, LogOut } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

export function DashboardMore() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("taman_current_user");
    navigate({ to: "/", replace: true });
  };
  const securityItems = [
    { title: "Change Passcode", subtitle: "Update your 4-digit PIN", icon: Key },
  ];

  const preferenceItems = [
    { title: "Notifications", subtitle: "SMS reminders & alerts", icon: Bell },
  ];

  const helpItems = [
    { title: "Follow TAM-AN BMPC", subtitle: "We're on every social media", icon: Heart },
    { title: "Contact us", subtitle: "Via in-app chat, Messenger, or phone", icon: Headphones },
    { title: "About", subtitle: "Version 1.0.0", icon: Info },
  ];

  const Section = ({ title, items }: { title: string, items: any[] }) => (
    <div className="mb-6">
      <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-3 px-2">{title}</h3>
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        {items.map((item, index) => (
          <div key={index} className="group">
            <button
              className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#eff6ff] flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-[#3b82f6]" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-foreground">{item.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.subtitle}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground opacity-50" />
            </button>
            {index < items.length - 1 && <div className="h-px bg-border mx-4" />}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 p-6 lg:p-8">
      <h1 className="text-2xl font-bold text-foreground mb-6">More</h1>

      <Section title="Security" items={securityItems} />
      <Section title="Preferences" items={preferenceItems} />
      <Section title="Help" items={helpItems} />

      <button
        type="button"
        onClick={handleLogout}
        className="w-full flex justify-center items-center gap-2 border border-red-200 text-red-500 bg-transparent hover:bg-red-50 py-3 rounded-2xl font-semibold transition-colors mt-2"
      >
        <LogOut className="w-4 h-4" />
        Log out
      </button>
    </main>
  );
}
