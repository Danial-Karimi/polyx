'use client';

import { useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { contact, contactUi } from '@/content';
import {
  CONTACT_FIELD_ORDER,
  EMPTY_CONTACT_VALUES,
  resolveSubmission,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from '@/lib/contact';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';

type Status =
  | { kind: 'idle' }
  | { kind: 'invalid' }
  | { kind: 'draft' }
  | { kind: 'no-destination'; message: string }
  | { kind: 'copied' }
  | { kind: 'copy-failed' };

interface ContactFormProps {
  /** Overridable for tests; defaults to the configured destination. */
  destination?: string | null;
  /** Called with the mailto: URL. Defaults to opening the user's mail client. */
  onDraft?: (mailto: string) => void;
}

const openMailClient = (url: string) => {
  window.location.href = url;
};

export function ContactForm({ destination = contact.email, onDraft = openMailClient }: ContactFormProps) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<ContactValues>(EMPTY_CONTACT_VALUES);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [message, setMessage] = useState('');

  const fieldId = (f: ContactField) => `${id}-${f}`;
  const errorId = (f: ContactField) => `${id}-${f}-error`;

  const onChange = (field: ContactField) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    // After the first submit attempt, errors update live so the person sees them clear.
    if (submitted) setErrors(validateContact(next, contact.projectTypes));
    if (status.kind !== 'idle') setStatus({ kind: 'idle' });
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    const result = resolveSubmission(values, destination, contact.projectTypes);

    if (result.status === 'invalid') {
      setErrors(result.errors);
      setStatus({ kind: 'invalid' });
      const first = CONTACT_FIELD_ORDER.find((f) => result.errors[f]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    setMessage(result.message);
    if (result.status === 'draft') {
      setStatus({ kind: 'draft' });
      onDraft(result.mailto);
    } else {
      setStatus({ kind: 'no-destination', message: result.message });
    }
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setStatus({ kind: 'copied' });
    } catch {
      setStatus({ kind: 'copy-failed' });
    }
  };

  const describedBy = (f: ContactField) => (errors[f] ? errorId(f) : undefined);
  const f = contactUi.fields;
  const hasDestination = Boolean(destination);

  const statusText =
    status.kind === 'invalid'
      ? contactUi.status.invalid
      : status.kind === 'draft'
        ? contactUi.status.draftOpened
        : status.kind === 'no-destination'
          ? contactUi.status.noDestination
          : status.kind === 'copied'
            ? contactUi.copied
            : status.kind === 'copy-failed'
              ? contactUi.copyFailed
              : '';

  return (
    <form ref={formRef} className="contact-form" onSubmit={onSubmit} noValidate aria-label="فرم تماس">
      <div className="field" data-invalid={Boolean(errors.fullName)}>
        <label htmlFor={fieldId('fullName')}>{f.fullName.label}</label>
        <input
          id={fieldId('fullName')}
          name="fullName"
          type="text"
          autoComplete="name"
          placeholder={f.fullName.placeholder}
          value={values.fullName}
          onChange={onChange('fullName')}
          aria-required="true"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={describedBy('fullName')}
        />
        {errors.fullName ? (
          <p className="field__error" id={errorId('fullName')}>
            {errors.fullName}
          </p>
        ) : null}
      </div>

      <div className="field" data-invalid={Boolean(errors.email)}>
        <label htmlFor={fieldId('email')}>{f.email.label}</label>
        <input
          id={fieldId('email')}
          name="email"
          type="email"
          dir="ltr"
          inputMode="email"
          autoComplete="email"
          placeholder={f.email.placeholder}
          value={values.email}
          onChange={onChange('email')}
          aria-required="true"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describedBy('email')}
        />
        {errors.email ? (
          <p className="field__error" id={errorId('email')}>
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="field field--wide" data-invalid={Boolean(errors.projectType)}>
        <label htmlFor={fieldId('projectType')}>{f.projectType.label}</label>
        <select
          id={fieldId('projectType')}
          name="projectType"
          value={values.projectType}
          onChange={onChange('projectType')}
          aria-required="true"
          aria-invalid={Boolean(errors.projectType)}
          aria-describedby={describedBy('projectType')}
        >
          <option value="">{f.projectType.placeholder}</option>
          {contact.projectTypes.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        {errors.projectType ? (
          <p className="field__error" id={errorId('projectType')}>
            {errors.projectType}
          </p>
        ) : null}
      </div>

      <div className="field field--wide" data-invalid={Boolean(errors.description)}>
        <label htmlFor={fieldId('description')}>{f.description.label}</label>
        <textarea
          id={fieldId('description')}
          name="description"
          rows={6}
          placeholder={f.description.placeholder}
          value={values.description}
          onChange={onChange('description')}
          aria-required="true"
          aria-invalid={Boolean(errors.description)}
          aria-describedby={describedBy('description')}
        />
        {errors.description ? (
          <p className="field__error" id={errorId('description')}>
            {errors.description}
          </p>
        ) : null}
      </div>

      <div className="contact-form__footer">
        <Button type="submit" size="lg" icon={hasDestination ? 'mail' : 'check'}>
          {hasDestination ? contactUi.submit : contactUi.submitNoEmail}
        </Button>
        {status.kind === 'no-destination' || status.kind === 'copied' || status.kind === 'copy-failed' ? (
          <Button type="button" variant="secondary" size="lg" onClick={copyMessage}>
            {contactUi.copy}
          </Button>
        ) : null}
      </div>

      <p className="contact-form__status" role="status" aria-live="polite" data-kind={status.kind}>
        {statusText}
      </p>
      <p className="contact-form__note">
        <Icon name="mail" size={14} />
        <span>{contactUi.disclaimer}</span>
      </p>
    </form>
  );
}
