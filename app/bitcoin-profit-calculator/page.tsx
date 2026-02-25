'use client';
import { useState } from 'react';
import CalcLayout from '@/components/CalcLayout';

export default function BitcoinProfitCalculator() {
  const [buyPrice, setBuyPrice] = useState('');
  const [sellPrice, setSellPrice] = useState('');
  const [investment, setInvestment] = useState('');

  const buy = parseFloat(buyPrice) || 0;
  const sell = parseFloat(sellPrice) || 0;
  const inv = parseFloat(investment) || 0;
  const btcAmount = buy > 0 ? inv / buy : 0;
  const sellValue = btcAmount * sell;
  const profit = sellValue - inv;
  const pctReturn = inv > 0 ? ((profit / inv) * 100) : 0;

  return (
    <CalcLayout slug="bitcoin-profit-calculator" faq={[
      { q: 'How do I calculate Bitcoin profit?', a: 'Divide your investment by the buy price to get BTC amount, then multiply by the sell price. Subtract your original investment to get profit.' },
      { q: 'Should I include fees?', a: 'Most exchanges charge 0.1-1.5% per trade. For accurate results, factor in trading fees from your actual investment.' },
      { q: 'Is Bitcoin a good investment in 2026?', a: 'Bitcoin has historically outperformed most asset classes over long time horizons, but past performance doesn\'t guarantee future results. Always do your own research.' },
    ]}>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-[#888] mb-1">Buy Price (USD)</label>
          <input className="input" type="number" placeholder="e.g. 30000" value={buyPrice} onChange={e => setBuyPrice(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm text-[#888] mb-1">Sell Price (USD)</label>
          <input className="input" type="number" placeholder="e.g. 100000" value={sellPrice} onChange={e => setSellPrice(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm text-[#888] mb-1">Investment Amount (USD)</label>
          <input className="input" type="number" placeholder="e.g. 1000" value={investment} onChange={e => setInvestment(e.target.value)} />
        </div>
      </div>
      {inv > 0 && buy > 0 && (
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center"><div className="text-[#888] text-xs">BTC Amount</div><div className="text-xl font-bold">{btcAmount.toFixed(8)}</div></div>
          <div className="text-center"><div className="text-[#888] text-xs">Sell Value</div><div className="text-xl font-bold text-white">${sellValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div></div>
          <div className="text-center"><div className="text-[#888] text-xs">Profit/Loss</div><div className={`text-xl font-bold ${profit >= 0 ? 'text-[#4ade80]' : 'text-red-500'}`}>${profit >= 0 ? '+' : ''}{profit.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div></div>
          <div className="text-center"><div className="text-[#888] text-xs">Return</div><div className={`text-xl font-bold ${pctReturn >= 0 ? 'text-[#4ade80]' : 'text-red-500'}`}>{pctReturn >= 0 ? '+' : ''}{pctReturn.toFixed(2)}%</div></div>
        </div>
      )}
    </CalcLayout>
  );
}
