import { useState, useRef } from "react";
import { ChevronLeft, Shield, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "@tanstack/react-router";

interface Props {
  onBack: () => void;
}

export function StepLogin({ onBack }: Props) {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"member" | "admin">("member");
  const memberPasscodeRef = useRef<HTMLInputElement>(null);
  const adminPasscodeRef = useRef<HTMLInputElement>(null);
  // Member state
  const [phone, setPhone] = useState("");
  const [memberPin, setMemberPin] = useState("");

  // Admin state
  const [email, setEmail] = useState("");
  const [adminPin, setAdminPin] = useState("");

  const handleMemberLogin = () => {
    // Perform authentication logic here for Members
    navigate({ to: "/dashboard" });
  };

  const handleAdminLogin = () => {
    // Perform authentication logic here for Admins
    navigate({ to: "/dashboard" });
  };

  if (mode === "admin") {
    return (
      <div className="flex flex-col h-full bg-slate-950 text-slate-50 p-6 rounded-3xl relative overflow-hidden shadow-2xl">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-slate-800/50 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

        <button onClick={onBack} className="self-start mb-6 z-10 text-slate-300 hover:text-white transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="flex-1 z-10">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700 shadow-inner mb-4">
              <Shield className="w-8 h-8 text-blue-400" />
            </div>
            <h1 className="text-2xl font-bold">Admin Portal</h1>
            <p className="mt-2 text-slate-400 text-sm">Authorized personnel only</p>
          </div>

          <div className="mt-8 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-300 ml-1">Email Address</label>
              <Input
                type="email"
                placeholder="admin@tamanbmpc.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 rounded-xl bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-500 shadow-sm"
              />
            </div>
            <div className="flex flex-col gap-1.5 items-center mt-2 relative">
              <label className="text-sm font-medium text-slate-300 mb-2 self-start ml-1">Passcode</label>
              <div
                className="flex gap-4 justify-center py-4 w-full cursor-text"
                onClick={() => adminPasscodeRef.current?.focus()}
              >
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`w-5 h-5 rounded-full border-2 transition-all duration-200 ${i < adminPin.length
                      ? "bg-slate-300 border-slate-300 scale-110"
                      : "border-slate-600 bg-transparent"
                      }`}
                  />
                ))}
              </div>
              <input
                ref={adminPasscodeRef}
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={adminPin}
                onChange={(e) => setAdminPin(e.target.value.replace(/\D/g, '').substring(0, 4))}
                className="opacity-0 absolute inset-0 w-full h-full cursor-text"
                aria-label="Passcode input"
              />
              <p className="text-xs text-slate-500 text-center pointer-events-none mt-1">
                Tap here and type your passcode
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 z-10">
          <Button
            variant="brand"
            size="xl"
            className="w-full shadow-sm"
            onClick={handleAdminLogin}
            disabled={!email || adminPin.length < 4}
          >
            Log in to Dashboard
          </Button>
          <button
            className="text-sm text-slate-400 hover:text-white underline underline-offset-4 transition-colors"
            onClick={() => setMode("member")}
          >
            Switch to Member Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full p-2">
      <button onClick={onBack} className="self-start mb-6">
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div className="flex-1">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center border border-border shadow-sm mb-4 text-brand">
            <User className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Welcome back</h1>
          <p className="mt-2 text-muted-foreground text-sm">Log in to your member account</p>
        </div>

        <div className="mt-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground ml-1">Mobile Number</label>
            <div className="flex items-center gap-2">
              <div className="h-12 px-4 rounded-xl bg-surface flex items-center text-sm font-medium text-surface-foreground shrink-0 border border-border">
                +63
              </div>
              <Input
                type="tel"
                placeholder="9XX XXX XXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                className="h-12 rounded-xl bg-surface text-base border-border shadow-sm w-full"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5 items-center mt-2 relative">
            <label className="text-sm font-medium text-foreground mb-2 self-start ml-1">Passcode</label>
            <div
              className="flex gap-4 justify-center py-4 w-full cursor-text"
              onClick={() => memberPasscodeRef.current?.focus()}
            >
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`w-5 h-5 rounded-full border-2 transition-all duration-200 ${i < memberPin.length
                    ? "bg-brand border-brand scale-110"
                    : "border-muted-foreground/40 bg-transparent"
                    }`}
                />
              ))}
            </div>
            <input
              ref={memberPasscodeRef}
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={memberPin}
              onChange={(e) => setMemberPin(e.target.value.replace(/\D/g, '').substring(0, 4))}
              className="opacity-0 absolute inset-0 w-full h-full cursor-text"
              aria-label="Passcode input"
            />
            <p className="text-xs text-muted-foreground text-center pointer-events-none mt-1">
              Tap here and type your passcode
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        <Button
          variant="brand"
          size="xl"
          className="w-full shadow-sm"
          onClick={handleMemberLogin}
          disabled={phone.length < 10 || memberPin.length < 4}
        >
          Log In
        </Button>
        <button
          className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
          onClick={() => setMode("admin")}
        >
          Staff or Admin? Log in here
        </button>
      </div>
    </div>
  );
}
