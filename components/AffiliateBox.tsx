"use client";
export default function AffiliateBox({ coin }: { coin?: string }) {
  return (
    <div className="my-6 bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border border-yellow-700/40 rounded-xl p-5">
      <p className="text-sm font-semibold text-yellow-300 mb-2">💰 Buy {coin || "Crypto"} on the Top Exchanges</p>
      <div className="flex flex-wrap gap-3">
        <a
          href="https://www.coinbase.com/join"
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="bg-blue-600 hover:bg-blue-500 text-white text-sm px-4 py-2 rounded-lg font-medium transition"
        >
          Coinbase →
        </a>
        <a
          href="https://accounts.binance.com/register"
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="bg-yellow-500 hover:bg-yellow-400 text-black text-sm px-4 py-2 rounded-lg font-medium transition"
        >
          Binance →
        </a>
        <a
          href="https://www.kraken.com/sign-up"
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="bg-purple-600 hover:bg-purple-500 text-white text-sm px-4 py-2 rounded-lg font-medium transition"
        >
          Kraken →
        </a>
      </div>
      <p className="text-xs text-gray-400 mt-2">Affiliate links — we may earn a commission at no extra cost to you.</p>
    </div>
  );
}
