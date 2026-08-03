import './globals.css';
import type { Metadata } from 'next';
import { DM_Mono, DM_Sans, Fraunces, Yellowtail } from 'next/font/google';

const dmSans = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-dm-sans' });
const dmMono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-dm-mono' });
const fraunces = Fraunces({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-fraunces' });
const yellowtail = Yellowtail({ subsets: ['latin'], weight: ['400'], variable: '--font-yellowtail' });

export const metadata: Metadata = {
  title: 'PROTEINED — Burgers. Wraps. Bowls. Every gram printed.',
  description:
    'High-protein burgers, wraps, bowls and oats from a Kerala cloud kitchen. Calories, protein, carbs, fat and added oil printed on every dish.',
};

const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#141C55',
};

export { viewport };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmMono.variable} ${fraunces.variable} ${yellowtail.variable}`}
    >
      <body
        style={{
          fontFamily: 'var(--font-dm-sans)',
        }}
      >
        {children}
      </body>
    </html>
  );
}
