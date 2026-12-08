'use client';

import { useSearchParams } from 'next/navigation';
import { TradeInquiryForm } from '@/components/TradeInquiryForm';

export function ConnectInquirySection() {
  const searchParams = useSearchParams();
  const object = searchParams.get('object');
  const intent = searchParams.get('intent');

  let defaultMessage = '';
  if (object) {
    if (intent === 'buy') {
      defaultMessage = `I would like to buy this object: ${object}\n\nDelivery city & PIN:\nPhone:\n`;
    } else if (intent === 'preorder') {
      defaultMessage = `Please notify me when available: ${object}\n\nEmail / phone:\n`;
    } else if (intent === 'question') {
      defaultMessage = `Question about object: ${object}\n\n`;
    } else {
      defaultMessage = `Enquiry regarding: ${object}\n\n`;
    }
  }

  const defaultType = intent === 'buy' || intent === 'preorder' ? 'general' : 'trade';

  return <TradeInquiryForm defaultMessage={defaultMessage} defaultType={defaultType} />;
}