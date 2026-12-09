import { redirect } from 'next/navigation';

/** @deprecated Use /about/our-story */
export default function WhatWeAreLegacyPage() {
  redirect('/about/our-story');
}