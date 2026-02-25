import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'CryptoCalc.tools — Free Bitcoin & Crypto Calculators',
  description: 'Free Bitcoin calculators: profit calculator, DCA calculator, mining profitability, sat converter, and 20+ more crypto & financial tools.',
  keywords: 'bitcoin calculator, crypto calculator, btc profit calculator, dca calculator, satoshi converter, mining calculator',
};

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/bitcoin-profit-calculator', label: 'BTC Profit' },
  { href: '/dca-calculator', label: 'DCA' },
  { href: '/satoshi-converter', label: 'Sats' },
  { href: '/mining-calculator', label: 'Mining' },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <nav className="border-b border-[#262626] px-4 py-3">
          <div className="max-w-6xl mx-auto flex items-center gap-6 overflow-x-auto">
            <Link href="/" className="text-[#f7931a] font-bold text-xl whitespace-nowrap">&#8383; CryptoCalc</Link>
            {NAV_LINKS.map(l => (
              <Link key={l.href} href={l.href} className="text-sm text-[#999] hover:text-white whitespace-nowrap transition-colors">{l.label}</Link>
            ))}
          </div>
        </nav>
        <main className="max-w-4xl mx-auto px-4 py-8">{children}</main>
        <footer className="border-t border-[#262626] px-4 py-8 mt-12 text-center text-[#555] text-sm">
          <div className="max-w-6xl mx-auto">
            <p>&copy; 2026 CryptoCalc.tools — Free Bitcoin &amp; Crypto Calculators</p>
            <p className="mt-2">Not financial advice. All calculations are estimates.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
