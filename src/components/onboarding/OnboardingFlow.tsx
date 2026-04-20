import { useState, useCallback } from "react";
import { useNavigate } from "@tanstack/react-router";
import logo from "@/assets/logo.png";

import { StepWelcome } from "./StepWelcome";
import { StepLogin } from "./StepLogin";
import { StepPermissions } from "./StepPermissions";
import { StepPhone } from "./StepPhone";
import { StepOTP } from "./StepOTP";
import { StepIDFront } from "./StepIDFront";
import { StepIDBack } from "./StepIDBack";
import { StepSelfie } from "./StepSelfie";
import { StepVerificationComplete } from "./StepVerificationComplete";
import { StepPrivacy } from "./StepPrivacy";
import { StepMembershipRequirements } from "./StepMembershipRequirements";
import { StepPersonalDetails } from "./StepPersonalDetails";
import { StepAddress } from "./StepAddress";
import { StepBeneficiaries } from "./StepBeneficiaries";
import { StepPMES } from "./StepPMES";
import { StepUpload } from "./StepUpload";
import { StepSubscription } from "./StepSubscription";
import { StepPasscode } from "./StepPasscode";

type Step =
  | "welcome" | "login" | "permissions" | "phone" | "otp"
  | "id-front" | "id-back" | "selfie" | "verified" | "privacy"
  | "membership" | "personal" | "address" | "beneficiaries"
  | "pmes" | "upload" | "subscription" | "passcode";

export function OnboardingFlow() {
  const [step, setStep] = useState<Step>("welcome");
  const [phone, setPhone] = useState("");
  const [draftUser, setDraftUser] = useState<any>({});
  const navigate = useNavigate();

  const goTo = useCallback((s: Step) => setStep(s), []);

  const renderStep = () => {
    switch (step) {
      case "welcome":
        return <StepWelcome onLogin={() => goTo("login")} onSignUp={() => goTo("permissions")} />;
      case "login":
        return <StepLogin onBack={() => goTo("welcome")} />;
      case "permissions":
        return <StepPermissions onNext={() => goTo("phone")} />;
      case "phone":
        return (
          <StepPhone
            onNext={(p) => {
              setPhone(p);
              setDraftUser((prev: any) => ({ ...prev, phone: p }));
              goTo("otp");
            }}
          />
        );
      case "otp":
        return <StepOTP phone={phone} onNext={() => goTo("selfie")} onBack={() => goTo("phone")} />;
      case "selfie":
        return <StepSelfie onNext={() => goTo("verified")} />;
      case "verified":
        return <StepVerificationComplete onNext={() => goTo("membership")} />;
      case "membership":
        return <StepMembershipRequirements onNext={() => goTo("privacy")} />;
      case "privacy":
        return <StepPrivacy onNext={() => goTo("id-front")} onBack={() => goTo("membership")} />;
      case "id-front":
        return (
          <StepIDFront
            onNext={(idType) => {
              if (idType === "passport") {
                goTo("personal");
              } else {
                goTo("id-back");
              }
            }}
          />
        );
      case "id-back":
        return <StepIDBack onNext={() => goTo("personal")} />;
      case "personal":
        return <StepPersonalDetails onNext={(details) => {
          setDraftUser((prev: any) => ({ ...prev, ...details }));
          goTo("address");
        }} />;
      case "address":
        return <StepAddress onNext={() => goTo("beneficiaries")} onBack={() => goTo("personal")} />;
      case "beneficiaries":
        return <StepBeneficiaries onNext={() => goTo("pmes")} onBack={() => goTo("address")} />;
      case "pmes":
        return <StepPMES onNext={() => goTo("upload")} />;
      case "upload":
        return <StepUpload onNext={() => goTo("subscription")} onBack={() => goTo("pmes")} />;
      case "subscription":
        return <StepSubscription onNext={(shares) => {
          setDraftUser((prev: any) => ({ ...prev, initialShares: shares }));
          goTo("passcode");
        }} />;
      case "passcode":
        return <StepPasscode onNext={(passcode) => {
          const finalUser = { ...draftUser, passcode };
          
          // Save to users array
          const savedUsers = localStorage.getItem("taman_users");
          const users = savedUsers ? JSON.parse(savedUsers) : [];
          users.push(finalUser);
          localStorage.setItem("taman_users", JSON.stringify(users));

          // Set as current logged in user
          localStorage.setItem("taman_current_user", JSON.stringify(finalUser));

          // Also keep validationQueue behavior to not break existing admin views
          const savedApp = localStorage.getItem('validationQueue');
          const queue = savedApp ? JSON.parse(savedApp) : [];
          const newApp = {
            id: Math.random().toString(36).substr(2, 9),
            name: `${finalUser.firstName || "New"} ${finalUser.lastName || "Member"}`,
            detail: "Associate Member Application",
            time: new Date().toLocaleString('sv').replace('T', ' ').substring(0, 16)
          };
          localStorage.setItem('validationQueue', JSON.stringify([newApp, ...queue]));

          navigate({ to: "/dashboard" });
        }} />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-[480px] min-h-[600px] flex flex-col">
        <div className="flex justify-center mb-4 sm:mb-8 shrink-0">
          <img src={logo} alt="TAM-AN BMPC Logo" className="h-12 sm:h-16 w-auto object-contain" />
        </div>
        {renderStep()}
      </div>
    </div>
  );
}
