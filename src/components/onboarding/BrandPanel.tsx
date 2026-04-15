import { Landmark } from "lucide-react";

export function BrandPanel() {
  return (
    <div className="hidden lg:flex lg:w-1/2 bg-brand flex-col items-center justify-center p-12 relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-brand-foreground/20 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-brand-foreground/10 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6 text-brand-foreground">
        <div className="w-20 h-20 rounded-2xl bg-brand-foreground/20 flex items-center justify-center backdrop-blur-sm">
          <Landmark className="w-10 h-10" strokeWidth={1.5} />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">TAM-AN BMPC</h1>
        <p className="text-lg text-brand-foreground/70 font-medium">
          Your cooperative. Digitally managed.
        </p>
      </div>
    </div>
  );
}
