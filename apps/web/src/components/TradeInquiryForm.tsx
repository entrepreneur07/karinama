'use client';

import { useState } from 'react';

type TradeInquiryFormProps = {
  defaultMessage?: string;
  defaultType?: 'trade' | 'artisan' | 'general';
};

export function TradeInquiryForm({
  defaultMessage = '',
  defaultType = 'trade',
}: TradeInquiryFormProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setError(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body = {
      type: String(fd.get('type') || 'trade'),
      name: String(fd.get('name')),
      email: String(fd.get('email')),
      message: String(fd.get('message')),
    };
    try {
      const res = await fetch('/api/v1/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(formatInquiryApiError(j));
      }
      setStatus('ok');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong');
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6 max-w-lg">
      <Field label="Inquiry type" name="type" as="select" defaultValue={defaultType}>
        <option value="trade">Wholesale / trade</option>
        <option value="artisan">Artisan partnership</option>
        <option value="general">Order / general</option>
      </Field>
      <Field label="Name" name="name" required />
      <Field label="Email" name="email" type="email" required />
      <Field
        label="Message"
        name="message"
        as="textarea"
        required
        rows={6}
        minLength={10}
        placeholder="Markets, MOQ, timelines… (at least 10 characters)"
        defaultValue={defaultMessage}
      />

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-atelier w-full justify-center py-3.5 disabled:opacity-60"
      >
        {status === 'loading' ? 'Sending…' : 'Send inquiry'}
      </button>

      {status === 'ok' && (
        <p className="form-success">Thank you — we will connect with you soon.</p>
      )}
      {status === 'error' && error && <p className="form-error">{error}</p>}
    </form>
  );
}

function formatInquiryApiError(body: unknown): string {
  const error = (body as { error?: { message?: unknown } })?.error;
  if (!error?.message) return 'Could not send';
  if (typeof error.message === 'string') return error.message;
  if (typeof error.message === 'object' && error.message !== null) {
    return Object.entries(error.message as Record<string, string[] | undefined>)
      .flatMap(([field, messages]) => (messages ?? []).map((m) => `${field}: ${m}`))
      .join(' ');
  }
  return 'Could not send';
}

function Field({
  label,
  name,
  as,
  type,
  required,
  rows,
  minLength,
  placeholder,
  children,
  defaultValue,
}: {
  label: string;
  name: string;
  as?: 'textarea' | 'select';
  type?: string;
  required?: boolean;
  rows?: number;
  minLength?: number;
  placeholder?: string;
  defaultValue?: string;
  children?: React.ReactNode;
}) {
  const className = 'atelier-field';

  return (
    <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-brass/90">
      {label}
      {as === 'textarea' ? (
        <textarea
          name={name}
          required={required}
          rows={rows}
          minLength={minLength}
          placeholder={placeholder}
          defaultValue={defaultValue}
          className={className}
        />
      ) : as === 'select' ? (
        <select name={name} className={className} defaultValue={defaultValue}>
          {children}
        </select>
      ) : (
        <input
          name={name}
          type={type ?? 'text'}
          required={required}
          defaultValue={defaultValue}
          className={className}
        />
      )}
    </label>
  );
}