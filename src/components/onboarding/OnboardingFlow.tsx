import { useState, useCallback } from "react";
import { BrandPanel } from "./BrandPanel";
import { StepWelcome } from "./StepWelcome";
import { StepPermissions } from "./StepPermissions";
import { StepPhone } from "./StepPhone";
import { StepOTP } from "./StepOTP";
import { StepIDFront } from "./StepIDFront";
import { StepIDBack } from "./StepIDBack";
import { StepSelfie } from "./StepSelfie";
import { StepVerificationComplete } from "./StepVerificationComplete";
import { StepPrivacy } from "./StepPrivacy";

type Step = "welcome" | "permissions" | "phone" | "otp" | "id-front" | "id-back" | "selfie" | "verified" | "privacy";

export function OnboardingFlow() {
  const [step, setStep] = useState<Step>("welcome");
  const [phone, setPhone] = useState("");

  const goTo = useCallback((s: Step) => setStep(s), []);

  const renderStep = () => {
    switch (step) {
      case "welcome":
        return <StepWelcome onNext={() => goTo("permissions")} />;
      case "permissions":
        return <StepPermissions onNext={() => goTo("phone")} />;
      case "phone":
        return (
          <StepPhone
            onNext={(p) => {
              setPhone(p);
              goTo("otp");
            }}
          />
        );
      case "otp":
        return <StepOTP phone={phone} onNext={() => goTo("id-front")} onBack={() => goTo("phone")} />;
      case "id-front":
        return <StepIDFront onNext={() => goTo("id-back")} />;
      case "id-back":
        return <StepIDBack onNext={() => goTo("selfie")} />;
      case "selfie":
        return <StepSelfie onNext={() => goTo("verified")} />;
      case "verified":
        return <StepVerificationComplete onNext={() => goTo("privacy")} />;
      case "privacy":
        return <StepPrivacy onNext={() => alert("Onboarding complete!")} onBack={() => goTo("verified")} />;
    }
  };

  return (
    <div className="flex min-h-screen">
      <BrandPanel />
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-background">
        <div className="w-full max-w-[450px] min-h-[600px] flex flex-col">
          {renderStep()}
        </div>
      </div>
    </div>
  );
}
