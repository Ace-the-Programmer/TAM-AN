import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormProgressTracker } from "./FormProgressTracker";

interface Props {
  onNext: (details: { firstName: string; lastName: string; [key: string]: any }) => void;
}

export function StepPersonalDetails({ onNext }: Props) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const handleNext = () => {
    onNext({ firstName, lastName });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="mb-4 sm:mb-6 text-center">
        <h1 className="text-xl sm:text-2xl font-bold text-foreground">Membership Application</h1>
        <p className="text-muted-foreground text-sm mt-1 mb-6">Please provide your personal details.</p>
        <FormProgressTracker currentStep={1} />
      </div>

      <div className="flex-1 overflow-y-auto pr-1 -mr-1 space-y-4 pb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Label htmlFor="branch">Branch Name</Label>
            <Input id="branch" defaultValue="Banaue Branch" readOnly className="mt-1.5 bg-muted" />
          </div>
          <div>
            <Label htmlFor="lastName">Last Name</Label>
            <Input 
              id="lastName" 
              placeholder="Enter last name" 
              className="mt-1.5" 
              value={lastName} 
              onChange={e => setLastName(e.target.value)} 
            />
          </div>
          <div>
            <Label htmlFor="firstName">First Name</Label>
            <Input 
              id="firstName" 
              placeholder="Enter first name" 
              className="mt-1.5"
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="middleName">Middle Name</Label>
            <Input id="middleName" placeholder="Enter middle name" className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="sex">Sex</Label>
            <Select>
              <SelectTrigger className="mt-1.5">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="birthPlace">Birth Place</Label>
            <Input id="birthPlace" placeholder="Enter birth place" className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="birthDate">Birth Date</Label>
            <Input id="birthDate" type="date" className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="civilStatus">Civil Status</Label>
            <Select>
              <SelectTrigger className="mt-1.5">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="single">Single</SelectItem>
                <SelectItem value="married">Married</SelectItem>
                <SelectItem value="widowed">Widowed</SelectItem>
                <SelectItem value="separated">Separated</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="genderIdentity">Gender Identity</Label>
            <Input id="genderIdentity" placeholder="e.g. Male, Female, Non-binary" className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" placeholder="9XX-XXX-XXXX" className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="Enter email address" className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="occupation">Occupation</Label>
            <Input id="occupation" placeholder="Enter occupation" className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="annualIncome">Annual Income</Label>
            <Input id="annualIncome" placeholder="Enter annual income" className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="dependents">No. of Dependents</Label>
            <Input id="dependents" type="number" placeholder="Enter number" className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="religion">Religion</Label>
            <Input id="religion" placeholder="Enter religion" className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="tin">TIN</Label>
            <Input id="tin" placeholder="XXX-XXX-XXX-XXX" className="mt-1.5" />
          </div>
        </div>
      </div>

      <Button variant="brand" size="xl" className="w-full mt-4" onClick={handleNext}>
        Next
      </Button>
    </div>
  );
}
