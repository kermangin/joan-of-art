"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { FormFieldWrapper } from "@/components/forms/form-field-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const questions = [
  ["brand", "What brand are we evaluating?"],
  ["offer", "What transformation do you sell?"],
  ["timeline", "How quickly do you want this handled?"],
  ["site", "What is broken about the current site or digital presence?"],
  ["decision", "Are you prepared to hand off the build if approved?"],
  ["budget", "What investment range have you set aside?"],
] as const;

export function QualifierForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-md border border-foreground/15 bg-card p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">
          Qualifier received
        </p>
        <h2 className="mt-3 text-3xl font-semibold">Your qualifier is in the studio queue.</h2>
        <p className="mt-4 text-muted-foreground">
          The full review workflow will connect later. For now, this confirms the path
          and keeps the application experience visible without touching the backend.
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-6 rounded-md border border-foreground/15 bg-card p-6 md:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      {questions.map(([id, label]) => (
        <FormFieldWrapper key={id} id={id} label={label}>
          <Input id={id} name={id} placeholder="Write the honest version." />
        </FormFieldWrapper>
      ))}
      <Button type="submit" className="w-full md:w-fit">
        Send for review <ArrowRight />
      </Button>
    </form>
  );
}
