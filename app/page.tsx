import { generateAllPages } from "@/lib/coins";
import { coins } from "@/lib/coins";

export default function Home() {
  const pages = generateAllPages();
  const converters = pages.filter((p) => p.type === "converter");
  const dcas = pages.filter((p) => p.type === "dca");
  const profits = pages.filter((p) => p.type === "profit");
  const others = pages.filter((p) => p.type === "mining" || p.type === "comparison");

  return (
    <div>
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Free Crypto Calculators & Converters
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Convert cryptocurrency to USD, calculate DCA returns, check mining profitability,
          and track your crypto investment gains — all for free.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-4">💱 Crypto to USD Converters</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {converters.map((p) => (
            <a key={p.slug} href={`/${p.slug}`}
              className="bg-gray-900 border border-gray-800 rounded-lg p-4 hover:border-yellow-500/50 transition">
              <p className="font-semibold text-white">{p.coin?.symbol} → USD</p>
              <p className="text-sm text-gray-400">{p.coin?.name}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-4">📊 DCA Calculators</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {dcas.map((p) => (
            <a key={p.slug} href={`/${p.slug}`}
              className="bg-gray-900 border border-gray-800 rounded-lg p-4 hover:border-yellow-500/50 transition">
              <p className="font-semibold text-white">{p.coin?.symbol} DCA</p>
              <p className="text-sm text-gray-400">{p.coin?.name}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-4">💰 Profit Calculators</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {profits.map((p) => (
            <a key={p.slug} href={`/${p.slug}`}
              className="bg-gray-900 border border-gray-800 rounded-lg p-4 hover:border-yellow-500/50 transition">
              <p className="font-semibold text-white">{p.coin?.symbol} Profit</p>
              <p className="text-sm text-gray-400">{p.coin?.name}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-4">⚡ More Tools</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {others.map((p) => (
            <a key={p.slug} href={`/${p.slug}`}
              className="bg-gray-900 border border-gray-800 rounded-lg p-4 hover:border-yellow-500/50 transition">
              <p className="font-semibold text-white">{p.h1}</p>
              <p className="text-sm text-gray-400">{p.type}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-gray-900 border border-gray-800 rounded-xl p-8 text-center">
        <h2 className="text-xl font-bold text-white mb-2">Why CryptoCalc.tools?</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-6 text-left">
          <div>
            <h3 className="font-semibold text-yellow-400 mb-1">⚡ Real-Time Prices</h3>
            <p className="text-sm text-gray-400">Live prices from CoinGecko API. Always up to date.</p>
          </div>
          <div>
            <h3 className="font-semibold text-yellow-400 mb-1">🔒 Free & Private</h3>
            <p className="text-sm text-gray-400">No sign-up required. No data stored. Calculations run in your browser.</p>
          </div>
          <div>
            <h3 className="font-semibold text-yellow-400 mb-1">📱 Works Everywhere</h3>
            <p className="text-sm text-gray-400">Mobile-friendly design. Use on any device, anywhere.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
