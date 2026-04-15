import { Heart, Headphones, Info } from "lucide-react";

const items = [
  {
    title: "Follow TAM-AN BMPC",
    subtitle: "We're on every social media",
    icon: Heart,
  },
  {
    title: "Contact us",
    subtitle: "Via in-app chat, Messenger, or phone",
    icon: Headphones,
  },
  {
    title: "About",
    subtitle: "Version 1.0.0",
    icon: Info,
  },
];

export function DashboardMore() {
  return (
    <div className="flex-1 p-6 lg:p-8">
      <div className="max-w-[600px] mx-auto space-y-3">
        <h1 className="text-2xl font-bold text-foreground mb-6">More</h1>
        {items.map((item) => (
          <button
            key={item.title}
            className="w-full flex items-center justify-between gap-4 rounded-2xl bg-muted/50 hover:bg-muted px-5 py-4 transition-colors text-left"
          >
            <div>
              <p className="text-sm font-semibold text-foreground">{item.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{item.subtitle}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center shrink-0">
              <item.icon className="w-5 h-5 text-brand" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
