import { Label } from "@/components/ui/label";

type FormFieldWrapperProps = {
  id: string;
  label: string;
  hint?: string;
  children: React.ReactNode;
};

export function FormFieldWrapper({ id, label, hint, children }: FormFieldWrapperProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-semibold">
        {label}
      </Label>
      {children}
      {hint && <p className="text-xs leading-5 text-muted-foreground">{hint}</p>}
    </div>
  );
}
