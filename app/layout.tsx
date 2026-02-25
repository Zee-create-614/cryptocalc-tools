import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CryptoCalc.tools — Free Crypto Calculators & Converters",
  description: "Free cryptocurrency calculators: convert crypto to USD, DCA calculator, profit calculator, mining profitability, and more.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* AdSense placeholder — replace data-ad-client with real ID */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-gray-950 text-gray-100 min-h-screen flex flex-col">
        <header className="border-b border-gray-800 px-4 py-3">
          <nav className="max-w-5xl mx-auto flex items-center justify-between">
            <a href="/" className="text-xl font-bold text-white">
              ⚡ CryptoCalc<span className="text-yellow-400">.tools</span>
            </a>
            <div className="flex gap-4 text-sm text-gray-400">
              <a href="/" className="hover:text-white">Home</a>
              <a href="/bitcoin-to-usd" className="hover:text-white">BTC→USD</a>
              <a href="/bitcoin-dca-calculator" className="hover:text-white">DCA</a>
              <a href="/bitcoin-profit-calculator" className="hover:text-white">Profit</a>
              <a href="/bitcoin-mining-calculator" className="hover:text-white">Mining</a>
            </div>
          </nav>
        </header>

        {/* Top ad slot */}
        <div className="max-w-5xl mx-auto w-full px-4 py-2">
          <div className="bg-gray-900 border border-gray-800 rounded h-24 flex items-center justify-center text-gray-600 text-xs">
            AD SLOT — Google AdSense
          </div>
        </div>

        <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6">{children}</main>

        {/* Bottom ad slot */}
        <div className="max-w-5xl mx-auto w-full px-4 py-2">
          <div className="bg-gray-900 border border-gray-800 rounded h-24 flex items-center justify-center text-gray-600 text-xs">
            AD SLOT — Google AdSense
          </div>
        </div>

        <footer className="border-t border-gray-800 mt-8 py-6 text-center text-gray-500 text-sm">
          <div className="max-w-5xl mx-auto px-4">
            <p>© {new Date().getFullYear()} CryptoCalc.tools — Free crypto calculators and converters.</p>
            <p className="mt-2 text-xs text-gray-600">
              Prices are for informational purposes only. Not financial advice.
              We may earn commissions from affiliate links.
            </p>
            <div className="mt-3 flex justify-center gap-4 text-xs">
              <a href="/privacy" className="hover:text-white">Privacy</a>
              <a href="/terms" className="hover:text-white">Terms</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
