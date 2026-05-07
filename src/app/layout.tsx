import type { Metadata } from 'next';
import { Inter, Exo_2 } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const exo2 = Exo_2({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-exo',
});

export const metadata: Metadata = {
  title: 'INDEP — Ingénieurie, Développement, Conceil',
  description:
    "Bureau d'études indépendant spécialisé en ingénieurie, développement de projets et conseil technique.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${inter.variable} ${exo2.variable}`}>
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  );
}
