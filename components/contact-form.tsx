"use client";

import { useId, useRef, useState } from "react";
import type { ChangeEvent, FormEvent, FocusEvent } from "react";
import { Mail } from "lucide-react";
import { BorderBeam } from "@/components/animations/border-beam";
import { Button, buttonClass } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  EMPTY_CONTACT_FIELDS,
  FIELD_LABELS,
  FIELD_ORDER,
  PROJECT_TYPES,
  buildGmailUrl,
  buildMailtoUrl,
  validateContact,
  validateField,
  type ContactFields,
  type FieldErrors,
  type FieldName,
} from "@/lib/contact";
import { fa } from "@/lib/utils";

type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

type Status =
  | { kind: "idle" }
  | { kind: "ready"; gmailUrl: string; mailtoUrl: string; popupBlocked: boolean };

const PROJECT_OPTIONS = PROJECT_TYPES.map((type) => ({ value: type, label: type }));

export function ContactForm() {
  const uid = useId().replace(/:/g, "");
  const summaryRef = useRef<HTMLDivElement>(null);

  const [values, setValues] = useState<ContactFields>(EMPTY_CONTACT_FIELDS);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const fieldId = (field: FieldName) => `${uid}-${field}`;
  const errorId = (field: FieldName) => `${fieldId(field)}-error`;

  const focusField = (field: FieldName) => {
    document.getElementById(fieldId(field))?.focus();
  };

  const handleChange =
    (field: FieldName) =>
    (event: ChangeEvent<FieldElement>) => {
      const value = event.target.value;
      setValues((prev) => ({ ...prev, [field]: value }));
      setStatus({ kind: "idle" });

      if (touched[field] || errors[field]) {
        const message = validateField(field, value);
        setErrors((prev) => {
          const next = { ...prev };
          if (message) next[field] = message;
          else delete next[field];
          return next;
        });
      }
    };

  const handleBlur =
    (field: FieldName) =>
    (event: FocusEvent<FieldElement>) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      const message = validateField(field, event.target.value);
      setErrors((prev) => {
        const next = { ...prev };
        if (message) next[field] = message;
        else delete next[field];
        return next;
      });
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, projectType: true, message: true });

    if (FIELD_ORDER.some((field) => nextErrors[field])) {
      setStatus({ kind: "idle" });
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    const gmailUrl = buildGmailUrl(values);
    const mailtoUrl = buildMailtoUrl(values);
    const opened = window.open(gmailUrl, "_blank");

    if (opened) opened.opener = null;

    setStatus({ kind: "ready", gmailUrl, mailtoUrl, popupBlocked: !opened });
  };

  const invalidFields = FIELD_ORDER.filter((field) => errors[field]);
  const describe = (field: FieldName, hintId?: string) => {
    const ids = [errors[field] ? errorId(field) : null, hintId].filter(Boolean);
    return ids.length > 0 ? ids.join(" ") : undefined;
  };

  const errorText = (field: FieldName) =>
    errors[field] ? (
      <p id={errorId(field)} className="text-[0.8125rem] leading-[1.8] text-danger">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={handleSubmit} aria-label="فرم تماس POLYX">
      <BorderBeam duration={9}>
        <div className="p-6 sm:p-8">
          <p className="text-[0.8125rem] text-subtle">
            فیلدهای دارای <span className="text-accent">*</span> الزامی هستند.
          </p>

          {invalidFields.length > 0 ? (
            <div
              ref={summaryRef}
              tabIndex={-1}
              role="alert"
              className="mt-5 rounded-2xl border border-danger/50 bg-danger/10 p-4 text-[0.9rem] leading-[1.9]"
            >
              <p className="font-semibold text-danger">
                فرم کامل نیست. {fa(invalidFields.length)} مورد را اصلاح کنید:
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1">
                {invalidFields.map((field) => (
                  <li key={field}>
                    <a
                      href={`#${fieldId(field)}`}
                      onClick={(event) => {
                        event.preventDefault();
                        focusField(field);
                      }}
                      className="link-underline"
                    >
                      {FIELD_LABELS[field]}: {errors[field]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field
              htmlFor={fieldId("name")}
              label={
                <>
                  {FIELD_LABELS.name} <span aria-hidden="true" className="text-accent">*</span>
                </>
              }
            >
              <Input
                id={fieldId("name")}
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="مثلاً: سارا محمدی"
                value={values.name}
                onChange={handleChange("name")}
                onBlur={handleBlur("name")}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={describe("name")}
              />
              {errorText("name")}
            </Field>

            <Field
              htmlFor={fieldId("email")}
              label={
                <>
                  {FIELD_LABELS.email} <span aria-hidden="true" className="text-accent">*</span>
                </>
              }
            >
              <Input
                id={fieldId("email")}
                name="email"
                type="email"
                required
                inputMode="email"
                autoComplete="email"
                dir="ltr"
                spellCheck={false}
                placeholder="name@example.com"
                value={values.email}
                onChange={handleChange("email")}
                onBlur={handleBlur("email")}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={describe("email")}
              />
              {errorText("email")}
            </Field>
          </div>

          <Field
            className="mt-5"
            htmlFor={fieldId("projectType")}
            label={
              <>
                {FIELD_LABELS.projectType} <span aria-hidden="true" className="text-accent">*</span>
              </>
            }
          >
            <Select
              id={fieldId("projectType")}
              name="projectType"
              required
              placeholder="یک گزینه انتخاب کنید…"
              options={PROJECT_OPTIONS}
              value={values.projectType}
              onChange={handleChange("projectType")}
              onBlur={handleBlur("projectType")}
              aria-invalid={errors.projectType ? true : undefined}
              aria-describedby={describe("projectType")}
            />
            {errorText("projectType")}
          </Field>

          <Field
            className="mt-5"
            htmlFor={fieldId("message")}
            label={
              <>
                {FIELD_LABELS.message} <span aria-hidden="true" className="text-accent">*</span>
              </>
            }
            hint="درباره‌ی مسئله، مخاطب و نتیجه‌ی مورد انتظار بنویسید."
            hintId={`${fieldId("message")}-hint`}
          >
            <Textarea
              id={fieldId("message")}
              name="message"
              required
              autoResize
              maxLength={1200}
              showCount
              placeholder="مثلاً: یک سامانه‌ی سفارش آنلاین با پنل مدیریت و اتصال به انبار"
              value={values.message}
              onChange={handleChange("message")}
              onBlur={handleBlur("message")}
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={describe("message", `${fieldId("message")}-hint`)}
            />
            {errorText("message")}
          </Field>

          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button type="submit" size="lg" className="h-12 text-base">
              <Mail aria-hidden="true" />
              ساختن ایمیل در Gmail
            </Button>
            <p className="text-[0.8125rem] leading-[1.85] text-subtle">
              هیچ اطلاعاتی در این سایت ذخیره نمی‌شود. ایمیل را خودتان در Gmail ارسال می‌کنید.
            </p>
          </div>

          {status.kind === "ready" ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-2xl border border-accent/45 bg-accent/[0.08] p-5"
            >
              <p className="flex items-center gap-2 text-[0.95rem] font-bold text-accent-strong">
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                ایمیل در Gmail آماده شد
              </p>
              <p className="mt-2 text-[0.9rem] leading-[1.95] text-muted">
                {status.popupBlocked
                  ? "پنجره‌ی Gmail به‌طور خودکار باز نشد؛ احتمالاً مرورگر پنجره‌های بازشونده را مسدود کرده است. روی دکمه‌ی زیر بزنید."
                  : "پنجره‌ی Gmail در زبانه‌ی جدید باز شد. متن ایمیل را بررسی کنید و خودتان دکمه‌ی ارسال را بزنید."}{" "}
                تا وقتی ارسال را تأیید نکنید، ایمیلی فرستاده نمی‌شود.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={status.gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass({ size: "sm", className: "h-11 px-5 text-[0.875rem]" })}
                >
                  باز کردن دوباره در Gmail
                </a>
                <a href={status.mailtoUrl} className="link-underline text-[0.875rem]">
                  ارسال با برنامه‌ی ایمیل
                </a>
              </div>
            </div>
          ) : null}
        </div>
      </BorderBeam>
    </form>
  );
}
