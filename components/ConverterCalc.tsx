"use client";
import { useState, useEffect } from "react";

export default function ConverterCalc({ coinId, symbol, fiat = "USD" }: { coinId: string; symbol: string; fiat?: string }) {
  const [amount, setAmount] = useState("1");
  const [price, setPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=${fiat.toLowerCase()}`)
      .then((r) => r.json())
      .then((d) => {
        setPrice(d[coinId]?.[fiat.toLowerCase()] ?? null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [coinId, fiat]);

  const numAmount = parseFloat(amount) || 0;
  const result = price ? numAmount * price : 0;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 my-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">Amount ({symbol})</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-lg text-white focus:outline-none focus:border-yellow-500"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Value ({fiat})</label>
          <div className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-lg text-green-400 font-mono">
            {loading ? "Loading..." : `$${result.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          </div>
        </div>
      </div>
      {price && (
        <p className="text-sm text-gray-500 mt-3">
          1 {symbol} = ${price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 6 })} {fiat} — Live price via CoinGecko
        </p>
      )}
      {/* Quick conversion table for SEO */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-gray-300 mb-2">{symbol} to {fiat} Conversion Table</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          {[0.01, 0.1, 0.5, 1, 5, 10, 50, 100].map((qty) => (
            <div key={qty} className="bg-gray-800 rounded px-3 py-2">
              <span className="text-gray-400">{qty} {symbol}</span>
              <br />
              <span className="text-white font-mono">
                {price ? `$${(qty * price).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "—"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
