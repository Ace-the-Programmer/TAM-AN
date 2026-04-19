import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Props {
  onNext: () => void;
}

const regularMustAlso = [
  "Be a holder of common shares",
  "Subscribe and pay the minimum share capital (₱5,000)",
  "Uphold the By-Laws, policies, and regulations",
  "Continually patronize the cooperative's products and services",
  "Contribute regularly towards capital build-up and savings",
  "Not convicted of any administrative, civil or criminal cases in the past 3 years",
  "Be of good moral character",
];

const regularRequirements = [
  "Attended Pre-Membership Education Seminar (PMES)",
  "Certificate of completion of PMES",
  "Filled out membership application form",
  "Submitted 1 pc 2x2 ID picture",
  "Submitted copy of Birth Certificate",
  "Paid minimum share capital of ₱5,000.00",
  "Membership fee ₱200, Damayan fee ₱200, Blood Samaritan ₱100, Initial savings deposit ₱100",
  "Signed subscription agreement",
  "1 primary valid ID or 2 secondary valid IDs",
];

const associateMustAlso = [
  "Subscribe to at least one preferred share (₱100 total)",
  "Uphold the By-Laws, policies, and regulations",
  "Continually patronize the cooperative's products and services",
  "Contribute regularly towards capital build-up and savings",
  "Not convicted of any administrative, civil or criminal cases in the past 3 years",
  "Be of good moral character",
];

const associateRequirements = [
  "Attended Pre-Membership Education Seminar (PMES)",
  "Certificate of completion of PMES",
  "Filled out membership application form",
  "Submitted 1 pc 2x2 ID picture",
  "Submitted copy of Birth Certificate",
  "Membership fee ₱200, Damayan fee ₱200, Blood Samaritan ₱100, Initial share capital ₱100, Initial savings deposit ₱100",
  "Signed subscription agreement",
  "1 primary valid ID or 2 secondary valid IDs",
];

const primaryIds = ["SSS/GSIS", "Driver's License", "PRC License", "Passport", "TIN ID"];
const secondaryIds = ["HDMF (Pag-ibig)", "PhilHealth", "Senior Citizen", "Postal ID", "School ID", "Employee's ID"];

function RequirementList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
          <span className="text-sm text-foreground leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function MembershipContent({ 
  description, 
  mustAlso, 
  requirements 
}: { 
  description: string; 
  mustAlso: string[]; 
  requirements: string[]; 
}) {
  return (
    <div className="space-y-6">
      <p className="text-sm text-foreground leading-relaxed">{description}</p>
      
      <div>
        <h3 className="font-semibold text-foreground mb-3">A member must also:</h3>
        <ul className="space-y-2 ml-5">
          {mustAlso.map((item, i) => (
            <li key={i} className="text-sm text-foreground leading-relaxed list-disc">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-semibold text-foreground mb-3">Requirements:</h3>
        <RequirementList items={requirements} />
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="font-semibold text-foreground mb-2">Primary IDs:</h4>
          <p className="text-sm text-foreground">{primaryIds.join(" • ")}</p>
        </div>
        <div>
          <h4 className="font-semibold text-foreground mb-2">Secondary IDs:</h4>
          <p className="text-sm text-foreground">{secondaryIds.join(" • ")}</p>
        </div>
      </div>
    </div>
  );
}

export function StepMembershipRequirements({ onNext }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="mb-4 sm:mb-6 text-center">
        <h1 className="text-xl sm:text-2xl font-bold text-foreground">Membership Requirements</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Review the requirements for your membership type.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="regular" className="w-full">
          <TabsList className="w-full grid grid-cols-2 mb-6">
            <TabsTrigger value="regular">Regular Member</TabsTrigger>
            <TabsTrigger value="associate">Associate Member</TabsTrigger>
          </TabsList>
          <TabsContent value="regular">
            <MembershipContent
              description="Regular Members are those who have complied with all the membership requirements and are entitled to all the rights and privileges of membership."
              mustAlso={regularMustAlso}
              requirements={regularRequirements}
            />
          </TabsContent>
          <TabsContent value="associate">
            <MembershipContent
              description="Associate Members are those who have no right to vote nor be voted upon and are entitled only to limited rights, privileges, and membership duration."
              mustAlso={associateMustAlso}
              requirements={associateRequirements}
            />
          </TabsContent>
        </Tabs>
      </div>

      <Button variant="brand" size="xl" className="w-full mt-6" onClick={onNext}>
        I Understand, Continue
      </Button>
    </div>
  );
}
