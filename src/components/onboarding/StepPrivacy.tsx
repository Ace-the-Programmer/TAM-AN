import { useState } from "react";
import { ChevronLeft, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

interface Props {
  onNext: () => void;
  onBack: () => void;
}

const rights = [
  { title: "Right to be informed", desc: "You have the right to be notified and furnished information before your personal data is entered and processed into our system." },
  { title: "Right to object", desc: "You have the right to object the processing of your personal data and to withdraw consent in case of changes to the information supplied to you." },
  { title: "Right to access", desc: "You have the right for reasonable access, upon demand, as to pertinent details of your personal data, including their collection, processing, storage, sharing, retention, disposal, and destruction." },
  { title: "Right to erasure or blocking", desc: "You have the right to suspend, withdraw, or order the blocking, removal, or destruction of your personal data upon discovery of substantial proof." },
  { title: "Right to damages", desc: "You have the right to be indemnified for any damages sustained due to false, incomplete, outdated, unlawfully obtained, or unauthorized use of personal data." },
  { title: "Right to file complaint", desc: "You have the right to complain for the misuse, malicious disclosure, or improper disposal of your personal information." },
  { title: "Right to rectify", desc: "You have the right to dispute and have corrected any inaccuracy or error in the data we hold about you." },
  { title: "Right to data portability", desc: "You have the right to obtain and electronically move, copy or transfer your data in a secure manner, for further use." },
];

const authorizations = [
  "Use my personal information or data in its processing in relation to my availment to their products and services.",
  "Retain my information for a period of ten years, or until such time that I wrote to Tam-an BMPC a written cancellation of my consent, whichever is earlier.",
  "Retain my information shared in the database of life insurance companies in accordance with the Insurance Regulation of the Philippines.",
  "Share my information to affiliates and third parties for any legitimate business purpose.",
  "Use my personal information/data for the protection and enforcement of rights and interest of Tam-an BMPC for legal proceedings or regulations.",
  "Inform me of future customer campaigns and base its offer using the personal information I shared with Tam-an BMPC.",
];

export function StepPrivacy({ onNext, onBack }: Props) {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-center relative mb-6 min-h-8">
        <button onClick={onBack} className="absolute left-0 text-foreground hover:text-brand transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center">
            <Shield className="w-4 h-4 text-brand" />
          </div>
          <h1 className="text-xl font-bold text-foreground">Privacy Notice & Consent</h1>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto pr-1 -mr-1 space-y-6 pb-4">
        <p className="text-sm text-foreground leading-relaxed">
          <strong>Tam-an Banaue Multipurpose Cooperative</strong> ("Tam-an BMPC", "We", "Us") is dedicated for the protection and security of the personal data of our Data Subjects ("You") in compliance to the Data Privacy Act of 2012 and its implementing guidelines.
        </p>

        <div>
          <h2 className="text-base font-semibold text-foreground mb-3">Your Rights as Data Subject:</h2>
          <div className="space-y-2">
            {rights.map((r) => (
              <div key={r.title} className="border border-border rounded-xl p-4">
                <h3 className="text-sm font-semibold text-foreground">{r.title}</h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-4">
          <p className="text-sm text-muted-foreground">For further inquiries:</p>
          <p className="text-sm font-medium text-foreground mt-1">
            (078) 321 6021 | 0966-280-5413 / 0955-430-4616
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold text-foreground mb-3">I authorize Tam-an BMPC to:</h2>
          <ul className="space-y-2 text-sm text-foreground list-disc pl-5">
            {authorizations.map((a, i) => (
              <li key={i} className="leading-relaxed">{a}</li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed">
          I also acknowledge and warrant that I have acquired the consent from all parties relevant to this consent and hold free and harmless and indemnify Tam-an BMPC from any complaint, suit, or damages which any party may file or claim in relation to my consent.
        </p>
      </div>

      {/* Sticky footer */}
      <div className="border-t border-border pt-4 mt-2 space-y-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <Checkbox
            checked={agreed}
            onCheckedChange={(v) => setAgreed(v === true)}
            className="mt-0.5"
          />
          <span className="text-xs text-foreground leading-relaxed">
            I have read, understood, and agree to the{" "}
            <span className="text-brand font-medium">Privacy Notice and Consent Form</span> of Tam-an BMPC under the Data Privacy Act of 2012.
          </span>
        </label>
        <Button variant="brand" size="xl" className="w-full" disabled={!agreed} onClick={onNext}>
          I Agree & Continue
        </Button>
      </div>
    </div>
  );
}
