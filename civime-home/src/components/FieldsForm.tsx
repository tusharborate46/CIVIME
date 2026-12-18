import { useState, useRef, useEffect, type ReactNode, type FormEvent } from "react";
import { Icon } from "./Artwork";
import { orangeButton, outlineButton, field, muted, label } from "../styles/classes";

type FieldSpec = {
  name: string;
  title: string;
  type?: string;
  auto?: string;
  placeholder?: string;
  options?: string[];
  optional?: boolean;
  min?: number;
};
export const fullName = {
  name: "name",
  title: "Full Name",
  auto: "name",
  placeholder: "Your full name",
};
export const email = {
  name: "email",
  title: "Email",
  type: "email",
  auto: "email",
  placeholder: "you@example.com",
};
export const phone = {
  name: "phone",
  title: "Phone",
  type: "tel",
  auto: "tel",
  placeholder: "e.g. +91 …",
};
export const password = {
  name: "password",
  title: "Password",
  type: "password",
  auto: "new-password",
  min: 8,
  placeholder: "At least 8 characters",
};
export const confirm = {
  ...password,
  name: "confirm",
  title: "Confirm Password",
  placeholder: "Repeat your password",
};

export function FieldsForm({
  specs,
  submit,
  success,
  initial,
  children,
  compact = false,
}: {
  specs: FieldSpec[];
  submit: string;
  success: string;
  initial?: Record<string, string>;
  children?: ReactNode;
  compact?: boolean;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (done) successRef.current?.focus();
  }, [done]);
  function handle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next: Record<string, string> = {};
    for (const spec of specs) {
      const raw = String(data.get(spec.name) ?? "");
      const value = spec.type === "password" ? raw : raw.trim();
      if (!value && !spec.optional) next[spec.name] = `Enter ${spec.title.toLowerCase()}.`;
      else if (value && spec.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        next[spec.name] = "Enter a valid email address.";
      else if (
        value &&
        spec.type === "tel" &&
        (!/^[+\d\s().-]+$/.test(value) ||
          value.replace(/\D/g, "").length < 7 ||
          value.replace(/\D/g, "").length > 15)
      )
        next[spec.name] = "Enter a phone number with 7 to 15 digits.";
      else if (value && spec.min && value.length < spec.min)
        next[spec.name] = `Use at least ${spec.min} characters.`;
      else if (spec.name === "confirm" && value !== data.get("password"))
        next[spec.name] = "Passwords do not match.";
    }
    setErrors(next);
    const invalid = Object.keys(next)[0];
    if (invalid) {
      (form.elements.namedItem(invalid) as HTMLElement)?.focus();
      return;
    }
    form.reset();
    setShown({});
    setDone(true);
  }
  if (done)
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="rounded-xl border border-[#9cb2a5] bg-[#eef6ef] p-5 text-[#153b32]"
      >
        <div role="status">
          <Icon name="check" size={25} />
          <h2 className="mt-2 text-xl font-extrabold">Preview complete</h2>
          <p className="mt-2 text-sm leading-relaxed">{success}</p>
        </div>
        <button className={`${outlineButton} mt-4`} onClick={() => setDone(false)}>
          Try another entry
        </button>
      </div>
    );
  return (
    <form noValidate onSubmit={handle} className={`grid gap-4 ${compact ? "sm:grid-cols-2" : ""}`}>
      {specs.map((s) => {
        const a11y = {
          id: `field-${s.name}`,
          name: s.name,
          required: !s.optional,
          "aria-invalid": !!errors[s.name],
          "aria-describedby": errors[s.name] ? `error-${s.name}` : undefined,
          defaultValue: initial?.[s.name] ?? "",
          className: `${field} ${errors[s.name] ? "border-[#a22d20]" : ""}`,
        };
        return (
          <div
            key={s.name}
            className={`grid min-w-0 content-start gap-1.5 ${compact && s.type === "textarea" ? "sm:col-span-2" : ""}`}
          >
            <label htmlFor={a11y.id} className={label}>
              {s.title}
              {s.optional && <span className={`ml-1 font-normal ${muted}`}>(optional)</span>}
            </label>
            {s.options ? (
              <select {...a11y}>
                <option value="">Select {s.title.toLowerCase()}</option>
                {s.options.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            ) : s.type === "textarea" ? (
              <textarea {...a11y} rows={4} placeholder={s.placeholder} />
            ) : (
              <div className="relative">
                <input
                  {...a11y}
                  className={`${a11y.className} ${s.type === "password" ? "pr-24" : ""}`}
                  type={shown[s.name] ? "text" : (s.type ?? "text")}
                  autoComplete={s.auto}
                  placeholder={s.placeholder}
                  maxLength={s.type === "password" ? 256 : 220}
                />
                {s.type === "password" && (
                  <button
                    className="absolute inset-y-0 right-1 min-h-11 px-3 text-sm font-bold text-[#913b11] hover:underline"
                    type="button"
                    aria-label={
                      shown[s.name] ? `Hide ${s.title.toLowerCase()}` : `Show ${s.title.toLowerCase()}`
                    }
                    onClick={() => setShown({ ...shown, [s.name]: !shown[s.name] })}
                  >
                    {shown[s.name] ? "Hide" : "Show"}
                  </button>
                )}
              </div>
            )}
            {errors[s.name] && (
              <p role="alert" id={`error-${s.name}`} className="text-sm font-medium text-[#a22d20]">
                {errors[s.name]}
              </p>
            )}
          </div>
        );
      })}
      {children}
      <button
        className={`${orangeButton} mt-1 w-full ${compact ? "sm:col-span-2 sm:w-auto sm:justify-self-start sm:px-7" : ""}`}
        type="submit"
      >
        {submit}
        <Icon name="arrow" size={17} />
      </button>
    </form>
  );
}
