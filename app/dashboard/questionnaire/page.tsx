import { FormFieldWrapper } from "@/components/forms/form-field-wrapper";
import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function QuestionnairePage() {
  return (
    <div className="mx-auto max-w-4xl">
      <DashboardCard title="Cocoon questionnaire" eyebrow="Client intake">
        <p className="mb-6 leading-7 text-muted-foreground">
          This is where the client explains the brand once. The live version will save
          structured answers to Supabase; for now, these fields define the intake shape.
        </p>
        <div className="grid gap-5">
          <FormFieldWrapper id="transformation" label="What transformation does your work create?">
            <Input id="transformation" placeholder="The change your client feels after working with you" />
          </FormFieldWrapper>
          <FormFieldWrapper id="audience" label="Who needs to feel seen when they land on your site?">
            <Input id="audience" placeholder="Name the person, not just the demographic" />
          </FormFieldWrapper>
          <FormFieldWrapper id="conviction" label="What are you no longer willing to sound like?">
            <Input id="conviction" placeholder="Safe, vague, too polished, too soft..." />
          </FormFieldWrapper>
          <Button className="w-fit" disabled>
            Saving connects later
          </Button>
        </div>
      </DashboardCard>
    </div>
  );
}
