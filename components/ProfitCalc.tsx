"use client";
import { useState, useEffect } from "react";

export default function ProfitCalc({ coinId, symbol, coinName }: { coinId: string; symbol: string; coinName: string }) {
  const [buyPrice, setBuyPrice] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [currentPrice, setCurrentPrice] = useState<number | null>(null);

  useEffect(() => {
    fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd`)
      .then((r) => r.json())
      .then((d) => {
        const p = d[coinId]?.usd ?? null;
        setCurrentPrice(p);
        if (p && !buyPrice) setBuyPrice(String(p * 0.8)); // default to 20% below current
      })
      .catch(() => {});
  }, [coinId]);

  const bp = parseFloat(buyPrice) || 0;
  const qty = parseFloat(quantity) || 0;
  const cp = currentPrice || 0;
  const invested = bp * qty;
  const currentValue = cp * qty;
  const profit = currentValue - invested;
  const pctReturn = invested > 0 ? ((profit / invested) * 100) : 0;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 my-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">Buy Price (USD)</label>
          <input
            type="number"
            value={buyPrice}
            onChange={(e) => setBuyPrice(e.target.value)}
            placeholder="e.g. 50000"
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Quantity ({symbol})</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Current Price</label>
          <div className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-yellow-400 font-mono">
            {currentPrice ? `$${currentPrice.toLocaleString()}` : "Loading..."}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 bg-gray-800 rounded-lg p-4">
        <div>
          <p className="text-sm text-gray-400">Total Invested</p>
          <p className="text-xl font-bold text-white">${invested.toLocaleString("en-US", { maximumFractionDigits: 2 })}</p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Current Value</p>
          <p className="text-xl font-bold text-white">${currentValue.toLocaleString("en-US", { maximumFractionDigits: 2 })}</p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Profit/Loss</p>
          <p className={`text-xl font-bold ${profit >= 0 ? "text-green-400" : "text-red-400"}`}>
            {profit >= 0 ? "+" : ""}${profit.toLocaleString("en-US", { maximumFractionDigits: 2 })} ({pctReturn.toFixed(1)}%)
          </p>
        </div>
      </div>
      <div className="mt-6 text-sm text-gray-300 leading-relaxed">
        <h3 className="text-lg font-semibold text-white mb-2">How to Calculate {coinName} Profit</h3>
        <p>
          To calculate your {coinName} profit: subtract your total cost basis (buy price × quantity) from the current
          market value. This calculator uses live {symbol} prices to show your unrealized gains or losses in real time.
        </p>
      </div>
    </div>
  );
}
