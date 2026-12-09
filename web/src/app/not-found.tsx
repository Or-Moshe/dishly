import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ padding: 32, textAlign: 'center' }}>
      <h1 style={{ fontSize: 22, marginBottom: 8 }}>העמוד לא נמצא</h1>
      <Link href="/">חזרה לפיד</Link>
    </div>
  );
}
