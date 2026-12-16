import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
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
import { sendDemoRequest } from "@/lib/demo-request.functions";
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

type Failure = "server" | "network";

const failureText: Record<Failure, string> = {
  server:
    "We couldn't save your request because of a problem on our side. Your details are still in the form, so please try again.",
  network:
    "We couldn't reach the server. Check your connection and try again. Your details are still in the form.",
};

/**
 * Demo request form. Input is validated in the browser, then sent to the server, which validates
 * it again and stores it. The confirmation appears only after the server reports it stored.
 */
export function DemoRequestForm() {
  const [values, setValues] = useState<DemoRequestInput>(emptyDemoRequest);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState<DemoRequest | null>(null);
  const [failure, setFailure] = useState<Failure | null>(null);
  // Spam trap: hidden from people, so only automated submissions fill it.
  const [website, setWebsite] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  // One id per submission, reused when the visitor retries, so a retry is never stored twice.
  const requestId = useRef<string | null>(null);

  const send = useServerFn(sendDemoRequest);
  const mutation = useMutation({
    mutationFn: (data: DemoRequest) => {
      requestId.current ??= crypto.randomUUID();
      return send({ data: { ...data, requestId: requestId.current, website } });
    },
    onSuccess: (result, data) => {
      if (!result.ok) {
        setFailure("server");
        return;
      }
      requestId.current = null;
      setSubmitted(data);
    },
    onError: (error) => {
      const offline = typeof navigator !== "undefined" && !navigator.onLine;
      setFailure(offline || error instanceof TypeError ? "network" : "server");
    },
  });
  const submitting = mutation.isPending;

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
    if (submitting) return;
    setFailure(null);
    const result = validateDemoRequest(values);
    if (result.ok) {
      setErrors({});
      mutation.mutate(result.data);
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
        <h2 className="type-h3 mt-6">Thanks, {submitted.fullName}. We have your request.</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Your demo request for {submitted.organization} has been received by Wardline.
        </p>
        <Button
          variant="outline"
          size="lg"
          className="mt-8"
          onClick={() => {
            setSubmitted(null);
            setValues(emptyDemoRequest);
            setWebsite("");
          }}
        >
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-busy={submitting}
      className="rounded-[1.25rem] border border-border bg-card p-6 shadow-card sm:p-10"
    >
      <h2 className="type-h3">Request a demo</h2>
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

      {/* Spam trap: off-screen, out of the tab order and hidden from assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="demo-website">Website</label>
        <input
          id="demo-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {failure ? (
        <div
          role="alert"
          className="mt-8 flex gap-3 rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm leading-relaxed text-foreground"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
          <p>{failureText[failure]}</p>
        </div>
      ) : null}

      <Button type="submit" size="lg" disabled={submitting} className="mt-8 w-full sm:w-auto">
        {submitting ? (
          <>
            <Loader2
              className="size-4 animate-spin motion-reduce:animate-none"
              aria-hidden="true"
            />
            Sending request…
          </>
        ) : failure ? (
          "Try again"
        ) : (
          "Book a Demo"
        )}
      </Button>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Your details are used to respond to this request. See the{" "}
        <Link to="/privacy" className="font-semibold text-primary-dark hover:underline">
          privacy policy draft
        </Link>
        .
      </p>
    </form>
  );
}
