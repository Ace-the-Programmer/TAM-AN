import { Bell, Camera, HardDrive } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  onNext: () => void;
}

const permissions = [
  { icon: Bell, label: "Notifications" },
  { icon: Camera, label: "Camera & Gallery" },
  { icon: HardDrive, label: "Storage" },
];

export function StepPermissions({ onNext }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-foreground">Before we get started</h1>
        <p className="mt-2 text-muted-foreground text-sm">
          We need your permission to access the following:
        </p>

        <div className="mt-8 flex flex-col gap-5">
          {permissions.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-brand" />
              </div>
              <span className="text-base font-medium text-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <Button variant="brand" size="xl" className="w-full mt-8" onClick={onNext}>
        Continue
      </Button>
    </div>
  );
}
