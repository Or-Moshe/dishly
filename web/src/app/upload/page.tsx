import type { Metadata } from 'next';
import { UploadForm } from '@/components/upload/UploadForm';

export const metadata: Metadata = { title: 'מתכון חדש · Dishly' };

export default function UploadPage() {
  return <UploadForm />;
}
