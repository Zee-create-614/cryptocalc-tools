"use client";
import { useState } from "react";

export default function DCACalc({ symbol, coinName }: { symbol: string; coinName: string }) {
  const [investment, setInvestment] = useState("100");
  const [frequency, setFrequency] = useState("weekly");
  const [months, setMonths] = useState("12");

  const inv = parseFloat(investment) || 0;
  const m = parseInt(months) || 12;
  const periods = frequency === "weekly" ? m * 4.33 : frequency === "biweekly" ? m * 2.17 : m;
  const totalInvested = inv * Math.floor(periods);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 my-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">Investment per period ($)</label>
          <input
            type="number"
            value={investment}
            onChange={(e) => setInvestment(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Frequency</label>
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white"
          >
            <option value="weekly">Weekly</option>
            <option value="biweekly">Biweekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Duration (months)</label>
          <input
            type="number"
            value={months}
            onChange={(e) => setMonths(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500"
          />
        </div>
      </div>
      <div className="bg-gray-800 rounded-lg p-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-400">Total Invested</p>
            <p className="text-2xl font-bold text-white">${totalInvested.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Number of Purchases</p>
            <p className="text-2xl font-bold text-yellow-400">{Math.floor(periods)}</p>
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-3">
          DCA into {coinName} by investing ${inv} {frequency} for {m} months.
          Dollar cost averaging reduces the impact of volatility on your {symbol} purchases.
        </p>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold text-white mb-3">What is Dollar Cost Averaging (DCA)?</h3>
        <p className="text-gray-300 text-sm leading-relaxed">
          Dollar cost averaging is an investment strategy where you invest a fixed amount of money at regular intervals,
          regardless of the asset&apos;s price. When applied to {coinName}, DCA helps smooth out the effects of
          price volatility. Instead of trying to time the market, you systematically build your {symbol} position over time.
        </p>
        <h4 className="text-md font-semibold text-white mt-4 mb-2">Benefits of DCA for {coinName}</h4>
        <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
          <li>Eliminates the stress of timing the {symbol} market</li>
          <li>Reduces impact of short-term volatility</li>
          <li>Builds discipline and consistent investment habits</li>
          <li>Lower average cost per {symbol} during bear markets</li>
          <li>Easy to automate on exchanges like Coinbase and Binance</li>
        </ul>
      </div>
    </div>
  );
}
