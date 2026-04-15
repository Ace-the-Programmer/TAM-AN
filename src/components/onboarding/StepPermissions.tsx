import { Bell, Camera, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface Props {
  onNext: () => void;
}

const permissions = [
  {
    icon: Bell,
    label: "Notifications",
    description: "To send you real-time updates regarding your membership and loan approval status.",
  },
  {
    icon: Camera,
    label: "Camera & Gallery",
    description: "Required to scan your Government ID and perform the liveness selfie check securely.",
  },
  {
    icon: FolderOpen,
    label: "Storage",
    description: "Needed to securely save your application receipts and download your subscription agreements.",
  },
];

export function StepPermissions({ onNext }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Before we get started</h1>
          <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
            To ensure a smooth and secure application, TAM-AN BMPC needs access to the following:
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          {permissions.map(({ icon: Icon, label, description }) => (
            <Card key={label} className="p-5 bg-surface border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-brand-foreground" />
                </div>
                <div className="flex-1 pt-0.5">
                  <h3 className="text-base font-semibold text-foreground mb-1">{label}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Button variant="brand" size="xl" className="w-full mt-8" onClick={onNext}>
        Continue
      </Button>
    </div>
  );
}
