import type { Metadata } from 'next';
import { MyContentView } from '@/components/profile/MyContentView';

export const metadata: Metadata = { title: 'התוכן שלי · Dishly' };

export default function MyContentPage() {
  return <MyContentView />;
}
