import { z } from 'zod';

export const deliveryDetailsSchema = z.object({
  customerName: z.string().min(2).max(120),
  customerPhone: z.string().min(10).max(20),
  customerEmail: z.string().email().optional().or(z.literal('')),
  addressLine1: z.string().min(5).max(200),
  addressLine2: z.string().max(200).optional().or(z.literal('')),
  city: z.string().min(2).max(80),
  state: z.string().min(2).max(80),
  pincode: z.string().regex(/^\d{6}$/, 'Pincode must be 6 digits'),
});

export type DeliveryDetails = z.infer<typeof deliveryDetailsSchema>;

export function deliveryDetailsToRazorpayCustomerDetails(
  details: DeliveryDetails,
  email: string,
) {
  const digits = details.customerPhone.replace(/\D/g, '').slice(-10);
  return {
    name: details.customerName.trim(),
    contact: `+91${digits}`,
    email: email.trim(),
    shipping_address: {
      line1: details.addressLine1.trim(),
      line2: (details.addressLine2?.trim() || details.addressLine1.trim()).slice(0, 200),
      city: details.city.trim(),
      country: 'IND' as const,
      state: details.state.trim(),
      zipcode: details.pincode.trim(),
    },
  };
}