import { CheckCircle2, Info } from "lucide-react";
import { useRef, useState, type FormEvent, type ReactNode } from "react";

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
import { Textarea } from "@/components/ui/textarea";
import {
  emptyDemoRequest,
  organizationTypes,
  validateDemoRequest,
  type DemoRequest,
  type DemoRequestField,
  type DemoRequestInput,
} from "@/lib/demo-request";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<DemoRequestField, string>>;

const fieldOrder: DemoRequestField[] = [
  "fullName",
  "workEmail",
  "organization",
  "organizationType",
  "phone",
  "message",
];

const controlClass =
  "h-12 rounded-xl border-input bg-background px-4 text-base shadow-none focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive";

function Field({
  id,
  label,
  error,
  optional = false,
  className,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  optional?: boolean;
  className?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id} className="text-sm font-semibold">
        {label}
        {optional ? (
          <span className="ml-1.5 font-normal text-muted-foreground">(optional)</span>
        ) : null}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Demo request form. Prototype behaviour: input is validated in the browser and a confirmation
 * is shown, but nothing is sent or stored anywhere.
 */
export function DemoRequestForm() {
  const [values, setValues] = useState<DemoRequestInput>(emptyDemoRequest);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState<DemoRequest | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (field: DemoRequestField, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateDemoRequest(values);
    if (result.ok) {
      setErrors({});
      setSubmitted(result.data);
      return;
    }
    setErrors(result.errors);
    const first = fieldOrder.find((f) => result.errors[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`#demo-${first}`)?.focus();
  };

  const aria = (field: DemoRequestField) =>
    errors[field]
      ? ({ "aria-invalid": true, "aria-describedby": `demo-${field}-error` } as const)
      : {};

  if (submitted) {
    return (
      <div
        role="status"
        className="animate-fade-swap rounded-[1.25rem] border border-border bg-card p-8 shadow-card sm:p-10"
      >
        <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        <h2 className="mt-6 text-2xl font-bold">
          Thanks, {submitted.fullName}. Your details look good.
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Your demo request for {submitted.organization} passed all checks.
        </p>
        <div className="mt-6 flex gap-3 rounded-xl border border-border bg-surface p-4 text-sm leading-relaxed text-foreground/80">
          <Info className="mt-0.5 size-4 shrink-0 text-primary-dark" aria-hidden="true" />
          <p>
            This website is a prototype, so the request has not been sent to Wardline or saved
            anywhere. No one will be in touch as a result of this form yet.
          </p>
        </div>
        <Button
          variant="outline"
          size="lg"
          className="mt-8"
          onClick={() => {
            setSubmitted(null);
            setValues(emptyDemoRequest);
          }}
        >
          Fill in the form again
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      className="rounded-[1.25rem] border border-border bg-card p-6 shadow-card sm:p-10"
    >
      <h2 className="text-2xl font-bold">Request a demo</h2>
      <p className="mt-2 text-muted-foreground">All fields are required unless marked optional.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field id="demo-fullName" label="Full name" error={errors.fullName}>
          <Input
            id="demo-fullName"
            name="fullName"
            autoComplete="name"
            maxLength={100}
            value={values.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            className={controlClass}
            {...aria("fullName")}
          />
        </Field>
        <Field id="demo-workEmail" label="Work email" error={errors.workEmail}>
          <Input
            id="demo-workEmail"
            name="workEmail"
            type="email"
            autoComplete="email"
            maxLength={255}
            value={values.workEmail}
            onChange={(e) => set("workEmail", e.target.value)}
            className={controlClass}
            {...aria("workEmail")}
          />
        </Field>
        <Field id="demo-organization" label="Organization name" error={errors.organization}>
          <Input
            id="demo-organization"
            name="organization"
            autoComplete="organization"
            maxLength={150}
            value={values.organization}
            onChange={(e) => set("organization", e.target.value)}
            className={controlClass}
            {...aria("organization")}
          />
        </Field>
        <Field id="demo-organizationType" label="Organization type" error={errors.organizationType}>
          <Select
            value={values.organizationType}
            onValueChange={(value) => set("organizationType", value)}
          >
            <SelectTrigger
              id="demo-organizationType"
              className={controlClass}
              {...aria("organizationType")}
            >
              <SelectValue placeholder="Select a type" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {organizationTypes.map((type) => (
                <SelectItem key={type} value={type} className="min-h-10 rounded-lg">
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field id="demo-phone" label="Phone number" error={errors.phone} className="sm:col-span-2">
          <Input
            id="demo-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={20}
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={controlClass}
            {...aria("phone")}
          />
        </Field>
        <Field
          id="demo-message"
          label="Message"
          optional
          error={errors.message}
          className="sm:col-span-2"
        >
          <Textarea
            id="demo-message"
            name="message"
            rows={5}
            maxLength={1000}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            placeholder="Tell us about your organization and what you would like to see."
            className={cn(controlClass, "h-auto py-3")}
            {...aria("message")}
          />
        </Field>
      </div>

      <Button type="submit" size="lg" className="mt-8 w-full sm:w-auto">
        Book a Demo
      </Button>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Prototype notice: this form checks your details but does not send or store them.
      </p>
    </form>
  );
}
