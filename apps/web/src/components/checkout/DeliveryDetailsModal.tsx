'use client';

import { useEffect, useRef } from 'react';
import { OrnamentRule } from '@/components/OrnamentRule';
import { ScriptAccent } from '@/components/ScriptAccent';
import {
  DeliveryDetailsFields,
  readDeliveryDetailsFromFormData,
  type DeliveryPrefill,
} from '@/components/checkout/DeliveryDetailsFields';
import type { DeliveryDetails } from '@/lib/deliveryDetailsSchema';
import { typeBodySm, typeDisplayTitle, typeLabel, typeUiButton } from '@/lib/typography';

type Props = {
  open: boolean;
  title: string;
  subtitle: string;
  submitLabel: string;
  loading: boolean;
  error: string | null;
  defaultValues?: DeliveryPrefill;
  onClose: () => void;
  onSubmit: (details: DeliveryDetails) => void;
};

export function DeliveryDetailsModal({
  open,
  title,
  subtitle,
  submitLabel,
  loading,
  error,
  defaultValues,
  onClose,
  onSubmit,
}: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !loading) onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, loading, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-void/50 p-0 sm:items-center sm:p-4"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget && !loading) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delivery-modal-title"
        className="surface-atelier max-h-[92vh] w-full max-w-lg overflow-y-auto p-5 shadow-lg sm:rounded-sm sm:p-6"
      >
        <div className="text-center">
          <ScriptAccent className="text-base" />
          <OrnamentRule className="mx-auto mt-3 max-w-[6rem]" />
        </div>
        <p className={`mt-5 text-center ${typeLabel}`}>Delivery</p>
        <h2 id="delivery-modal-title" className={`mt-2 text-center ${typeDisplayTitle}`}>
          {title}
        </h2>
        <p className={`mt-2 text-center ${typeBodySm}`}>{subtitle}</p>

        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(readDeliveryDetailsFromFormData(new FormData(e.currentTarget)));
          }}
        >
          <DeliveryDetailsFields idPrefix="prepaid-" defaultValues={defaultValues} />
          {error ? <p className="text-sm form-error">{error}</p> : null}
          <div className="flex flex-col gap-2 border-t border-brass/10 pt-4 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={loading}
              className={`btn-atelier disabled:opacity-60 ${typeUiButton}`}
            >
              {loading ? 'Please wait…' : submitLabel}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={onClose}
              className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50 hover:text-ink disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}