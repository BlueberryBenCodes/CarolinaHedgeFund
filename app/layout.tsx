import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Carolina Hedge Fund',
  description: 'UNC Kenan-Flagler student-run multi-strategy investment organization.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
