import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'La Maison - Restaurant Gastronomique',
  description: 'Une expérience gastronomique raffinée au cœur de la ville',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
