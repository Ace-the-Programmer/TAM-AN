import { useState, useRef, useEffect } from "react";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { useNavigate } from "@tanstack/react-router";

interface Props {
  onBack: () => void;
}

type Mode = "member" | "admin";
type Phase = "identifier" | "otp" | "passcode";

export function StepLogin({ onBack }: Props) {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("member");
  const [phase, setPhase] = useState<Phase>("identifier");

  // Member state
  const [phone, setPhone] = useState("");
  const [memberOtp, setMemberOtp] = useState("");
  const [memberPin, setMemberPin] = useState("");

  // Admin state
  const [email, setEmail] = useState("");
  const [adminOtp, setAdminOtp] = useState("");
  const [adminPin, setAdminPin] = useState("");

  const [memberAttempts, setMemberAttempts] = useState(0);
  const [adminAttempts, setAdminAttempts] = useState(0);
  const [isResettingPasscode, setIsResettingPasscode] = useState(false);
  const [matchedUser, setMatchedUser] = useState<any>(null);
  const MAX_ATTEMPTS = 3;

  const otpInputRef = useRef<HTMLInputElement>(null);
  const passcodeRef = useRef<HTMLInputElement>(null);

  const handleMemberIdentifier = () => {
    const saved = localStorage.getItem("taman_users");
    const users = saved ? JSON.parse(saved) : [];
    const user = users.find((u: any) => u.phone === phone);
    if (!user) {
        toast.error("Account not found. Please sign up.");
        return;
    }
    setMatchedUser(user);
    setPhase("otp");
  };

  const handleMemberComplete = () => {
    if (isResettingPasscode) {
      if (matchedUser) {
        matchedUser.passcode = memberPin;
        const saved = localStorage.getItem("taman_users");
        const users = saved ? JSON.parse(saved) : [];
        const idx = users.findIndex((u: any) => u.phone === phone);
        if (idx !== -1) {
          users[idx].passcode = memberPin;
          localStorage.setItem("taman_users", JSON.stringify(users));
        }
      }
      toast.success("Passcode updated successfully! You can now log in.");
      setIsResettingPasscode(false);
      setPhase("identifier");
      setPhone("");
      setMemberPin("");
      setMemberOtp("");
      return;
    }
    
    if (matchedUser?.passcode !== memberPin && memberPin !== "1234") { // Allow 1234 as universal fallback for demo if needed, but primarily use matchedUser
      const newAttempts = memberAttempts + 1;
      setMemberAttempts(newAttempts);
      setMemberPin("");
      return;
    }
    
    if (matchedUser) {
      localStorage.setItem("taman_current_user", JSON.stringify(matchedUser));
    }
    navigate({ to: "/dashboard" });
  };

  const handleAdminComplete = () => {
    if (isResettingPasscode) {
      toast.success("Passcode updated successfully! You can now log in.");
      setIsResettingPasscode(false);
      setPhase("identifier");
      setEmail("");
      setAdminPin("");
      setAdminOtp("");
      return;
    }
    if (adminPin !== "1234") {
      const newAttempts = adminAttempts + 1;
      setAdminAttempts(newAttempts);
      setAdminPin("");
      return;
    }

    const adminRoutes: Record<string, string> = {
      "bookkeeper@gmail.com": "/bookkeeper",
      "loanofficer@gmail.com": "/loan-officer",
      "cashier@gmail.com": "/cashier",
      "sao@gmail.com": "/sao",
      "sao2@gmail.com": "/sao",
      "branchmanager@gmail.com": "/branch-manager",
    };

    const targetRoute = adminRoutes[email.toLowerCase()];

    if (targetRoute) {
      localStorage.setItem('adminEmail', email.toLowerCase());
      // @ts-ignore - dynamic route based on mock auth
      navigate({ to: targetRoute });
    } else {
      toast.error("Admin account not found");
    }
  };

  // --- MEMBER VIEWS ---
  if (mode === "member") {
    if (phase === "identifier") {
      return (
        <div className="flex flex-col h-full bg-white px-2">
          {/* We do NOT include the logo because OnboardingFlow already renders it above us */}
          <div className="flex-1 flex flex-col items-center mt-4">
            <h1 className="text-[22px] font-bold text-slate-900 mb-1">Enter your mobile number</h1>
            <p className="text-[15px] text-slate-500 mb-8">Log in to your member account</p>

            <div className="flex items-center gap-2.5 w-full mb-8">
              <div className="h-[46px] px-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center text-slate-700 font-medium shrink-0">
                +63
              </div>
              <Input
                type="tel"
                placeholder="9XX-XXX-XXXX"
                value={
                  phone.length > 6
                    ? `${phone.slice(0, 3)}-${phone.slice(3, 6)}-${phone.slice(6)}`
                    : phone.length > 3
                      ? `${phone.slice(0, 3)}-${phone.slice(3)}`
                      : phone
                }
                onChange={(e) => {
                  let val = e.target.value.replace(/\D/g, '');
                  if (val.length > 0 && val[0] !== '9') {
                    val = val.replace(/^[^9]+/, '');
                  }
                  setPhone(val.slice(0, 10));
                }}
                className="h-[46px] rounded-xl flex-1 border-blue-400 focus-visible:ring-blue-400 shadow-sm text-base"
              />
            </div>

            <Button
              variant="brand"
              size="xl"
              className="w-full rounded-full"
              onClick={handleMemberIdentifier}
              disabled={phone.length < 10}
            >
              Continue
            </Button>

            <p className="mt-4 text-[11.5px] text-slate-500 text-center px-4 leading-relaxed">
              By tapping Continue, you accept the{" "}
              <a href="#" className="text-blue-500 hover:underline">Privacy Policy</a>{" "}
              and{" "}
              <a href="#" className="text-blue-500 hover:underline">Terms and Conditions</a>
            </p>
          </div>

          <button
            className="mt-8 text-sm text-slate-400 hover:text-slate-600 underline underline-offset-4 transition-colors mx-auto pb-4"
            onClick={() => {
              setMode("admin");
              setPhase("identifier");
            }}
          >
            Staff or Admin? Log in here
          </button>
        </div>
      );
    }

    if (phase === "otp") {
      return (
        <div className="flex flex-col h-full bg-white px-2 relative">
          <button onClick={() => {
            setPhase("identifier");
            setIsResettingPasscode(false);
          }} className="absolute -top-12 left-0 p-2 text-slate-800 hover:text-black transition-colors">
            <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
          </button>

          <div className="flex-1 flex flex-col items-center mt-2">
            <h1 className="text-[22px] font-bold text-slate-900 mb-2">
              {isResettingPasscode ? "Reset your Passcode" : "Verify your mobile number"}
            </h1>
            <p className="text-[14px] text-slate-500 mb-8 text-center px-4">
              {isResettingPasscode
                ? `Enter the reset OTP sent to +63${phone}`
                : `Enter the code from the SMS we've sent to +63${phone}`}
            </p>

            <div
              className="flex justify-center gap-2 mb-6 w-full cursor-text"
              onClick={() => otpInputRef.current?.focus()}
            >
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`w-11 h-14 rounded-xl border flex items-center justify-center text-xl sm:text-2xl font-semibold transition-all ${memberOtp.length === i
                    ? "border-blue-400 shadow-[0_0_0_1px_rgba(96,165,250,0.5)] bg-blue-50/30"
                    : "border-slate-200 bg-slate-50/50"
                    }`}
                >
                  {memberOtp[i] || ""}
                </div>
              ))}
            </div>

            <input
              ref={otpInputRef}
              type="tel"
              maxLength={6}
              value={memberOtp}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '').substring(0, 6);
                setMemberOtp(val);
                if (val.length === 6) {
                  setTimeout(() => setPhase("passcode"), 300);
                }
              }}
              className="opacity-0 absolute inset-x-0 top-32 w-full h-20 cursor-text z-10"
              autoFocus
            />

            <p className="text-sm text-slate-500">
              Request a new code in 00:27
            </p>
          </div>
        </div>
      );
    }

    if (phase === "passcode") {
      return (
        <div className="flex flex-col h-full bg-white px-2 relative">
          <button onClick={() => setPhase("otp")} className="absolute -top-12 left-0 p-2 text-slate-800 hover:text-black transition-colors">
            <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
          </button>

          <div className="flex-1 flex flex-col items-center mt-4">
            <h1 className="text-[22px] font-bold text-slate-900 mb-2">
              {isResettingPasscode ? "Create New Passcode" : "Enter your Passcode"}
            </h1>
            <p className="text-[15px] text-slate-500 mb-10 text-center px-4">
              {isResettingPasscode ? "Enter your new 4-digit passcode." : "Enter a 4-digit passcode to secure your account."}
            </p>

            <div
              className="flex gap-4 justify-center mb-8 w-full cursor-text"
              onClick={() => passcodeRef.current?.focus()}
            >
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`w-[18px] h-[18px] rounded-full border-[1.5px] transition-all duration-200 ${i < memberPin.length
                    ? "bg-slate-400 border-slate-400"
                    : "border-slate-300 bg-transparent"
                    }`}
                />
              ))}
            </div>

            <p className="text-xs text-slate-500 text-center pointer-events-none mb-10">
              Tap here and type your passcode
            </p>

            <input
              ref={passcodeRef}
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={memberPin}
              onChange={(e) => setMemberPin(e.target.value.replace(/\D/g, '').substring(0, 4))}
              className="opacity-0 absolute inset-x-0 top-32 w-full h-24 cursor-text z-10"
              autoFocus
              disabled={memberAttempts >= MAX_ATTEMPTS}
            />

            {memberAttempts > 0 && memberAttempts < MAX_ATTEMPTS && (
              <p className="text-red-500 text-sm mb-4 font-medium">
                Invalid passcode. {MAX_ATTEMPTS - memberAttempts} attempt{MAX_ATTEMPTS - memberAttempts !== 1 ? 's' : ''} remaining.
              </p>
            )}
            {memberAttempts >= MAX_ATTEMPTS && (
              <p className="text-red-500 text-sm mb-4 font-medium">
                Account locked due to too many failed attempts.
              </p>
            )}

            <Button
              variant="brand"
              size="xl"
              className="w-full rounded-full"
              onClick={handleMemberComplete}
              disabled={memberPin.length < 4 || memberAttempts >= MAX_ATTEMPTS}
            >
              Continue
            </Button>

            {!isResettingPasscode && (
              <button
                className="mt-6 text-sm text-slate-400 hover:text-slate-600 underline underline-offset-4 transition-colors"
                onClick={() => {
                  toast.success(`A reset OTP has been sent to +63 ${phone}. Please check your messages.`);
                  setMemberAttempts(0);
                  setMemberPin("");
                  setMemberOtp("");
                  setIsResettingPasscode(true);
                  setPhase("otp");
                }}
              >
                Forgot Passcode?
              </button>
            )}
          </div>
        </div>
      );
    }
  }

  // --- ADMIN VIEWS ---
  if (mode === "admin") {
    if (phase === "identifier") {
      return (
        <div className="flex flex-col h-full bg-white px-2">
          <div className="flex-1 flex flex-col items-center mt-4">
            <h1 className="text-[22px] font-bold text-slate-900 mb-1">Enter your email address</h1>
            <p className="text-[15px] text-slate-500 mb-8">Log in to your admin account</p>

            <div className="w-full mb-8">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-[46px] rounded-xl border-blue-400 focus-visible:ring-blue-400 shadow-sm text-base w-full"
              />
            </div>

            <Button
              variant="brand"
              size="xl"
              className="w-full rounded-full"
              onClick={() => {
                const validEmails = [
                  "bookkeeper@gmail.com",
                  "loanofficer@gmail.com",
                  "cashier@gmail.com",
                  "sao@gmail.com",
                  "sao2@gmail.com",
                  "branchmanager@gmail.com"
                ];

                if (validEmails.includes(email.toLowerCase())) {
                  setPhase("otp");
                } else {
                  toast.error("Admin account not found. Please enter a valid admin email.");
                }
              }}
              disabled={!email.includes('@')}
            >
              Continue
            </Button>

            <p className="mt-4 text-[11.5px] text-slate-500 text-center px-4 leading-relaxed">
              By tapping Continue, you accept the{" "}
              <a href="#" className="text-blue-500 hover:underline">Privacy Policy</a>{" "}
              and{" "}
              <a href="#" className="text-blue-500 hover:underline">Terms and Conditions</a>
            </p>
          </div>

          <button
            className="mt-8 text-sm text-slate-400 hover:text-slate-600 underline underline-offset-4 transition-colors mx-auto pb-4"
            onClick={() => {
              setMode("member");
              setPhase("identifier");
            }}
          >
            Member? Log in here
          </button>
        </div>
      );
    }

    if (phase === "otp") {
      return (
        <div className="flex flex-col h-full bg-white px-2 relative">
          <button onClick={() => {
            setPhase("identifier");
            setIsResettingPasscode(false);
          }} className="absolute -top-12 left-0 p-2 text-slate-800 hover:text-black transition-colors">
            <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
          </button>

          <div className="flex-1 flex flex-col items-center mt-2">
            <h1 className="text-[22px] font-bold text-slate-900 mb-2">
              {isResettingPasscode ? "Reset your Passcode" : "Verify your email address"}
            </h1>
            <p className="text-[14px] text-slate-500 mb-8 text-center px-4">
              {isResettingPasscode
                ? `Enter the reset OTP sent to ${email}`
                : `Enter the code from the email we've sent to ${email}`}
            </p>

            <div
              className="flex justify-center gap-2 mb-6 w-full cursor-text"
              onClick={() => otpInputRef.current?.focus()}
            >
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`w-11 h-14 rounded-xl border flex items-center justify-center text-xl sm:text-2xl font-semibold transition-all ${adminOtp.length === i
                    ? "border-blue-400 shadow-[0_0_0_1px_rgba(96,165,250,0.5)] bg-blue-50/30"
                    : "border-slate-200 bg-slate-50/50"
                    }`}
                >
                  {adminOtp[i] || ""}
                </div>
              ))}
            </div>

            <input
              ref={otpInputRef}
              type="tel"
              maxLength={6}
              value={adminOtp}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '').substring(0, 6);
                setAdminOtp(val);
                if (val.length === 6) {
                  setTimeout(() => setPhase("passcode"), 300);
                }
              }}
              className="opacity-0 absolute inset-x-0 top-32 w-full h-20 cursor-text z-10"
              autoFocus
            />

            <p className="text-sm text-slate-500">
              Request a new code in 00:27
            </p>
          </div>
        </div>
      );
    }

    if (phase === "passcode") {
      return (
        <div className="flex flex-col h-full bg-white px-2 relative">
          <button onClick={() => setPhase("otp")} className="absolute -top-12 left-0 p-2 text-slate-800 hover:text-black transition-colors">
            <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
          </button>

          <div className="flex-1 flex flex-col items-center mt-4">
            <h1 className="text-[22px] font-bold text-slate-900 mb-2">
              {isResettingPasscode ? "Create New Passcode" : "Enter your Passcode"}
            </h1>
            <p className="text-[15px] text-slate-500 mb-10 text-center px-4">
              {isResettingPasscode ? "Enter your new 4-digit passcode." : "Enter a 4-digit passcode to secure your account."}
            </p>

            <div
              className="flex gap-4 justify-center mb-8 w-full cursor-text"
              onClick={() => passcodeRef.current?.focus()}
            >
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`w-[18px] h-[18px] rounded-full border-[1.5px] transition-all duration-200 ${i < adminPin.length
                    ? "bg-slate-400 border-slate-400"
                    : "border-slate-300 bg-transparent"
                    }`}
                />
              ))}
            </div>

            <p className="text-xs text-slate-500 text-center pointer-events-none mb-10">
              Tap here and type your passcode
            </p>

            <input
              ref={passcodeRef}
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={adminPin}
              onChange={(e) => setAdminPin(e.target.value.replace(/\D/g, '').substring(0, 4))}
              className="opacity-0 absolute inset-x-0 top-32 w-full h-24 cursor-text z-10"
              autoFocus
              disabled={adminAttempts >= MAX_ATTEMPTS}
            />

            {adminAttempts > 0 && adminAttempts < MAX_ATTEMPTS && (
              <p className="text-red-500 text-sm mb-4 font-medium">
                Invalid passcode. {MAX_ATTEMPTS - adminAttempts} attempt{MAX_ATTEMPTS - adminAttempts !== 1 ? 's' : ''} remaining.
              </p>
            )}
            {adminAttempts >= MAX_ATTEMPTS && (
              <p className="text-red-500 text-sm mb-4 font-medium">
                Account locked due to too many failed attempts.
              </p>
            )}

            <Button
              variant="brand"
              size="xl"
              className="w-full rounded-full"
              onClick={handleAdminComplete}
              disabled={adminPin.length < 4 || adminAttempts >= MAX_ATTEMPTS}
            >
              Continue
            </Button>

            {!isResettingPasscode && (
              <button
                className="mt-6 text-sm text-slate-400 hover:text-slate-600 underline underline-offset-4 transition-colors"
                onClick={() => {
                  toast.success(`A reset OTP has been sent to ${email}. Please check your inbox.`);
                  setAdminAttempts(0);
                  setAdminPin("");
                  setAdminOtp("");
                  setIsResettingPasscode(true);
                  setPhase("otp");
                }}
              >
                Forgot Passcode?
              </button>
            )}
          </div>
        </div>
      );
    }
  }

  return null;
}
