import type { DeliveryDetails } from '@/lib/deliveryDetailsSchema';
import { typeBodySm } from '@/lib/typography';

export type DeliveryPrefill = Partial<DeliveryDetails>;

type Props = {
  idPrefix?: string;
  defaultValues?: DeliveryPrefill;
  emailOptional?: boolean;
};

export function DeliveryDetailsFields({ idPrefix = '', defaultValues, emailOptional }: Props) {
  const d = defaultValues ?? {};
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Field
        label="Full name"
        name="customerName"
        required
        autoComplete="name"
        defaultValue={d.customerName}
        id={`${idPrefix}customerName`}
      />
      <Field
        label="Mobile"
        name="customerPhone"
        required
        type="tel"
        placeholder="10-digit"
        autoComplete="tel"
        defaultValue={d.customerPhone}
        id={`${idPrefix}customerPhone`}
      />
      <Field
        label={emailOptional ? 'Email (optional)' : 'Email'}
        name="customerEmail"
        type="email"
        required={!emailOptional}
        className="sm:col-span-2"
        autoComplete="email"
        defaultValue={d.customerEmail}
        id={`${idPrefix}customerEmail`}
      />
      <Field
        label="Address line 1"
        name="addressLine1"
        required
        className="sm:col-span-2"
        autoComplete="street-address"
        defaultValue={d.addressLine1}
        id={`${idPrefix}addressLine1`}
      />
      <Field
        label="Address line 2"
        name="addressLine2"
        className="sm:col-span-2"
        defaultValue={d.addressLine2}
        id={`${idPrefix}addressLine2`}
      />
      <Field
        label="City"
        name="city"
        required
        autoComplete="address-level2"
        defaultValue={d.city}
        id={`${idPrefix}city`}
      />
      <Field
        label="State"
        name="state"
        required
        autoComplete="address-level1"
        defaultValue={d.state}
        id={`${idPrefix}state`}
      />
      <Field
        label="Pincode"
        name="pincode"
        required
        pattern="\d{6}"
        placeholder="6 digits"
        defaultValue={d.pincode}
        id={`${idPrefix}pincode`}
      />
    </div>
  );
}

export function readDeliveryDetailsFromFormData(fd: FormData): DeliveryDetails {
  return {
    customerName: String(fd.get('customerName') ?? ''),
    customerPhone: String(fd.get('customerPhone') ?? ''),
    customerEmail: String(fd.get('customerEmail') ?? ''),
    addressLine1: String(fd.get('addressLine1') ?? ''),
    addressLine2: String(fd.get('addressLine2') ?? ''),
    city: String(fd.get('city') ?? ''),
    state: String(fd.get('state') ?? ''),
    pincode: String(fd.get('pincode') ?? ''),
  };
}

function Field({
  label,
  name,
  className = '',
  id,
  ...rest
}: {
  label: string;
  name: string;
  className?: string;
  id?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label htmlFor={id} className={`block ${typeBodySm} font-medium text-obsidian/80 ${className}`}>
      {label}
      <input
        id={id}
        name={name}
        className="mt-1 w-full border border-obsidian/15 bg-kora px-3 py-2 text-sm text-obsidian outline-none focus:border-brass"
        {...rest}
      />
    </label>
  );
}