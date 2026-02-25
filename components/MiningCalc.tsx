"use client";
import { useState } from "react";

export default function MiningCalc() {
  const [hashRate, setHashRate] = useState("100");
  const [power, setPower] = useState("3000");
  const [electricityCost, setElectricityCost] = useState("0.10");
  const [poolFee, setPoolFee] = useState("2");

  const hr = parseFloat(hashRate) || 0;
  const pw = parseFloat(power) || 0;
  const ec = parseFloat(electricityCost) || 0;
  const pf = parseFloat(poolFee) || 0;

  // Rough BTC mining estimation (simplified)
  const dailyBTC = (hr * 1e12 * 6.25 * 86400) / (2 ** 256 / (600 * 5e22)) / 1e8;
  const adjustedBTC = dailyBTC * (1 - pf / 100);
  const dailyPowerCost = (pw / 1000) * 24 * ec;
  const btcPrice = 95000; // approximate — real site would fetch live
  const dailyRevenue = adjustedBTC * btcPrice;
  const dailyProfit = dailyRevenue - dailyPowerCost;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 my-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">Hash Rate (TH/s)</label>
          <input type="number" value={hashRate} onChange={(e) => setHashRate(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Power Consumption (Watts)</label>
          <input type="number" value={power} onChange={(e) => setPower(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Electricity Cost ($/kWh)</label>
          <input type="number" value={electricityCost} onChange={(e) => setElectricityCost(e.target.value)} step="0.01"
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Pool Fee (%)</label>
          <input type="number" value={poolFee} onChange={(e) => setPoolFee(e.target.value)} step="0.5"
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 bg-gray-800 rounded-lg p-4">
        <div>
          <p className="text-sm text-gray-400">Daily Revenue</p>
          <p className="text-xl font-bold text-green-400">${dailyRevenue.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Daily Power Cost</p>
          <p className="text-xl font-bold text-red-400">${dailyPowerCost.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Daily Profit</p>
          <p className={`text-xl font-bold ${dailyProfit >= 0 ? "text-green-400" : "text-red-400"}`}>
            ${dailyProfit.toFixed(2)}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-3 bg-gray-800 rounded-lg p-4">
        <div>
          <p className="text-sm text-gray-400">Monthly Profit</p>
          <p className="text-lg font-bold text-white">${(dailyProfit * 30).toFixed(2)}</p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Yearly Profit</p>
          <p className="text-lg font-bold text-white">${(dailyProfit * 365).toFixed(2)}</p>
        </div>
      </div>
      <div className="mt-6 text-sm text-gray-300 leading-relaxed">
        <h3 className="text-lg font-semibold text-white mb-2">Bitcoin Mining Profitability Guide</h3>
        <p>Bitcoin mining profitability depends on several factors: your hash rate, electricity costs, hardware efficiency, and the current BTC price. Use this calculator to estimate your potential returns before investing in mining equipment.</p>
        <h4 className="text-md font-semibold text-white mt-4 mb-1">Popular Bitcoin Mining Hardware (2025)</h4>
        <ul className="list-disc list-inside space-y-1">
          <li>Antminer S21 — 200 TH/s, 3500W</li>
          <li>Whatsminer M60S — 186 TH/s, 3344W</li>
          <li>Antminer S19 XP — 140 TH/s, 3010W</li>
        </ul>
      </div>
    </div>
  );
}
