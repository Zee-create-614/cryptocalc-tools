// Page Generator Script — generates calculator pages from templates
// Run: node scripts/generate-pages.js
// This creates pages for all calculators that don't have custom implementations

const fs = require('fs');
const path = require('path');

const CALCULATOR_TEMPLATES = {
  'dca-calculator': {
    inputs: [
      { id: 'amount', label: 'Investment Per Period (USD)', placeholder: '100', type: 'number' },
      { id: 'frequency', label: 'Frequency', placeholder: '', type: 'select', options: ['Weekly', 'Bi-weekly', 'Monthly'] },
      { id: 'periods', label: 'Number of Periods', placeholder: '52', type: 'number' },
      { id: 'startPrice', label: 'Starting BTC Price (USD)', placeholder: '30000', type: 'number' },
      { id: 'endPrice', label: 'Ending BTC Price (USD)', placeholder: '100000', type: 'number' },
    ],
    calc: `const amt = parseFloat(vals.amount) || 0; const periods = parseInt(vals.periods) || 0; const sp = parseFloat(vals.startPrice) || 0; const ep = parseFloat(vals.endPrice) || 0;
    const totalInvested = amt * periods; const avgPrice = (sp + ep) / 2; const totalBtc = avgPrice > 0 ? totalInvested / avgPrice : 0; const currentValue = totalBtc * ep; const profit = currentValue - totalInvested; const pctReturn = totalInvested > 0 ? (profit / totalInvested * 100) : 0;`,
    results: [
      { label: 'Total Invested', expr: "`$${totalInvested.toLocaleString()}`" },
      { label: 'BTC Accumulated', expr: 'totalBtc.toFixed(8)' },
      { label: 'Current Value', expr: "`$${currentValue.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Profit/Loss', expr: "`${profit>=0?'+':''}$${profit.toLocaleString(undefined,{maximumFractionDigits:2})}`", color: 'profit>=0' },
    ],
    faq: [
      { q: 'What is Dollar Cost Averaging (DCA)?', a: 'DCA is an investment strategy where you invest a fixed amount at regular intervals, regardless of price. This reduces the impact of volatility.' },
      { q: 'Is DCA good for Bitcoin?', a: 'DCA has historically been effective for Bitcoin due to its high volatility. Buying regularly smooths out price swings over time.' },
    ],
  },
  'satoshi-converter': {
    inputs: [
      { id: 'sats', label: 'Satoshis', placeholder: '100000', type: 'number' },
      { id: 'btcPrice', label: 'BTC Price (USD)', placeholder: '100000', type: 'number' },
    ],
    calc: `const sats = parseFloat(vals.sats) || 0; const btcPrice = parseFloat(vals.btcPrice) || 0; const btc = sats / 100000000; const usd = btc * btcPrice; const satsPerDollar = btcPrice > 0 ? 100000000 / btcPrice : 0;`,
    results: [
      { label: 'BTC', expr: 'btc.toFixed(8)' },
      { label: 'USD Value', expr: "`$${usd.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Sats per Dollar', expr: 'Math.round(satsPerDollar).toLocaleString()' },
    ],
    faq: [
      { q: 'What is a Satoshi?', a: 'A Satoshi (sat) is the smallest unit of Bitcoin, equal to 0.00000001 BTC. Named after Bitcoin creator Satoshi Nakamoto.' },
      { q: 'How many Satoshis in a Bitcoin?', a: 'There are 100,000,000 (100 million) Satoshis in one Bitcoin.' },
    ],
  },
  'mining-calculator': {
    inputs: [
      { id: 'hashrate', label: 'Hash Rate (TH/s)', placeholder: '100', type: 'number' },
      { id: 'power', label: 'Power Consumption (W)', placeholder: '3000', type: 'number' },
      { id: 'elecCost', label: 'Electricity Cost ($/kWh)', placeholder: '0.10', type: 'number' },
      { id: 'btcPrice', label: 'BTC Price (USD)', placeholder: '100000', type: 'number' },
    ],
    calc: `const hr = parseFloat(vals.hashrate) || 0; const pw = parseFloat(vals.power) || 0; const ec = parseFloat(vals.elecCost) || 0; const bp = parseFloat(vals.btcPrice) || 0;
    const dailyBtc = hr * 0.00000318; const dailyRevenue = dailyBtc * bp; const dailyElecCost = (pw / 1000) * 24 * ec; const dailyProfit = dailyRevenue - dailyElecCost; const monthlyProfit = dailyProfit * 30; const yearlyProfit = dailyProfit * 365;`,
    results: [
      { label: 'Daily BTC', expr: 'dailyBtc.toFixed(8)' },
      { label: 'Daily Revenue', expr: "`$${dailyRevenue.toFixed(2)}`" },
      { label: 'Daily Electricity', expr: "`-$${dailyElecCost.toFixed(2)}`" },
      { label: 'Daily Profit', expr: "`${dailyProfit>=0?\"+\":\"\"}$${dailyProfit.toFixed(2)}`", color: 'dailyProfit>=0' },
      { label: 'Monthly Profit', expr: "`${monthlyProfit>=0?\"+\":\"\"}$${monthlyProfit.toFixed(2)}`", color: 'monthlyProfit>=0' },
      { label: 'Yearly Profit', expr: "`${yearlyProfit>=0?\"+\":\"\"}$${yearlyProfit.toFixed(2)}`", color: 'yearlyProfit>=0' },
    ],
    faq: [
      { q: 'Is Bitcoin mining still profitable in 2026?', a: 'Profitability depends on electricity costs, hardware efficiency, and BTC price. Miners with cheap electricity (<$0.05/kWh) tend to be most profitable.' },
      { q: 'What hash rate do I need?', a: 'Modern ASIC miners typically offer 100-400 TH/s. The higher your hash rate relative to power consumption, the more profitable.' },
    ],
  },
  'compound-interest-calculator': {
    inputs: [
      { id: 'principal', label: 'Initial Investment (USD)', placeholder: '10000', type: 'number' },
      { id: 'monthly', label: 'Monthly Contribution (USD)', placeholder: '500', type: 'number' },
      { id: 'rate', label: 'Annual Interest Rate (%)', placeholder: '7', type: 'number' },
      { id: 'years', label: 'Years', placeholder: '20', type: 'number' },
    ],
    calc: `const p = parseFloat(vals.principal) || 0; const m = parseFloat(vals.monthly) || 0; const r = (parseFloat(vals.rate) || 0) / 100 / 12; const n = (parseInt(vals.years) || 0) * 12;
    let balance = p; for (let i = 0; i < n; i++) { balance = (balance + m) * (1 + r); } const totalContrib = p + m * n; const totalInterest = balance - totalContrib;`,
    results: [
      { label: 'Final Balance', expr: "`$${balance.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Total Contributed', expr: "`$${totalContrib.toLocaleString()}`" },
      { label: 'Total Interest', expr: "`$${totalInterest.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
    ],
    faq: [
      { q: 'What is compound interest?', a: 'Compound interest is interest earned on both the initial principal and accumulated interest from previous periods.' },
      { q: 'How often is interest compounded?', a: 'This calculator uses monthly compounding, which is common for savings accounts and investment returns.' },
    ],
  },
  'loan-calculator': {
    inputs: [
      { id: 'amount', label: 'Loan Amount (USD)', placeholder: '250000', type: 'number' },
      { id: 'rate', label: 'Annual Interest Rate (%)', placeholder: '6.5', type: 'number' },
      { id: 'term', label: 'Loan Term (Years)', placeholder: '30', type: 'number' },
    ],
    calc: `const la = parseFloat(vals.amount) || 0; const mr = (parseFloat(vals.rate) || 0) / 100 / 12; const n = (parseInt(vals.term) || 0) * 12;
    const payment = mr > 0 ? la * (mr * Math.pow(1+mr,n)) / (Math.pow(1+mr,n)-1) : (n>0 ? la/n : 0); const totalPaid = payment * n; const totalInterest = totalPaid - la;`,
    results: [
      { label: 'Monthly Payment', expr: "`$${payment.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Total Paid', expr: "`$${totalPaid.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Total Interest', expr: "`$${totalInterest.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
    ],
    faq: [
      { q: 'How is monthly payment calculated?', a: 'Using the standard amortization formula: M = P[r(1+r)^n]/[(1+r)^n-1], where P is principal, r is monthly rate, n is number of payments.' },
    ],
  },
  'mstr-cost-basis-calculator': {
    inputs: [
      { id: 'shares', label: 'MSTR Shares Owned', placeholder: '100', type: 'number' },
      { id: 'sharePrice', label: 'MSTR Share Price (USD)', placeholder: '350', type: 'number' },
      { id: 'totalBtc', label: 'MSTR Total BTC Holdings', placeholder: '450000', type: 'number' },
      { id: 'totalShares', label: 'MSTR Total Shares Outstanding', placeholder: '220000000', type: 'number' },
      { id: 'btcPrice', label: 'Current BTC Price (USD)', placeholder: '100000', type: 'number' },
    ],
    calc: `const shares = parseFloat(vals.shares) || 0; const sp = parseFloat(vals.sharePrice) || 0; const totalBtc = parseFloat(vals.totalBtc) || 0; const totalShares = parseFloat(vals.totalShares) || 0; const bp = parseFloat(vals.btcPrice) || 0;
    const btcPerShare = totalShares > 0 ? totalBtc / totalShares : 0; const yourBtc = btcPerShare * shares; const impliedBtcPrice = btcPerShare > 0 ? sp / btcPerShare : 0; const navPerShare = btcPerShare * bp; const premium = sp > 0 ? ((sp - navPerShare) / navPerShare * 100) : 0; const yourBtcValue = yourBtc * bp;`,
    results: [
      { label: 'BTC per Share', expr: 'btcPerShare.toFixed(8)' },
      { label: 'Your BTC Exposure', expr: 'yourBtc.toFixed(8)' },
      { label: 'Implied BTC Price', expr: "`$${impliedBtcPrice.toLocaleString(undefined,{maximumFractionDigits:0})}`" },
      { label: 'NAV per Share', expr: "`$${navPerShare.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Premium/Discount', expr: "`${premium>=0?'+':''}${premium.toFixed(1)}%`", color: 'premium<=0' },
      { label: 'Your BTC Value', expr: "`$${yourBtcValue.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
    ],
    faq: [
      { q: 'What is MSTR BTC cost basis?', a: 'It\'s the implied price you\'re paying for Bitcoin when buying through MicroStrategy shares, accounting for the premium or discount to NAV.' },
      { q: 'Why does MSTR trade at a premium?', a: 'MSTR often trades at a premium to its Bitcoin NAV due to leverage, active BTC acquisition strategy, and stock market accessibility.' },
    ],
  },
  'bitcoin-to-usd-converter': {
    inputs: [
      { id: 'btc', label: 'Bitcoin Amount', placeholder: '1.5', type: 'number' },
      { id: 'btcPrice', label: 'BTC Price (USD)', placeholder: '100000', type: 'number' },
    ],
    calc: `const btc = parseFloat(vals.btc) || 0; const bp = parseFloat(vals.btcPrice) || 0; const usd = btc * bp; const sats = btc * 100000000;`,
    results: [
      { label: 'USD Value', expr: "`$${usd.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Satoshis', expr: 'sats.toLocaleString()' },
    ],
    faq: [{ q: 'How do I convert BTC to USD?', a: 'Multiply your Bitcoin amount by the current BTC price in USD.' }],
  },
  'crypto-profit-calculator': {
    inputs: [
      { id: 'buyPrice', label: 'Buy Price (USD)', placeholder: '2000', type: 'number' },
      { id: 'sellPrice', label: 'Sell Price (USD)', placeholder: '4000', type: 'number' },
      { id: 'quantity', label: 'Quantity', placeholder: '5', type: 'number' },
      { id: 'buyFee', label: 'Buy Fee (%)', placeholder: '0.1', type: 'number' },
      { id: 'sellFee', label: 'Sell Fee (%)', placeholder: '0.1', type: 'number' },
    ],
    calc: `const bp = parseFloat(vals.buyPrice)||0; const sp = parseFloat(vals.sellPrice)||0; const qty = parseFloat(vals.quantity)||0; const bf = (parseFloat(vals.buyFee)||0)/100; const sf = (parseFloat(vals.sellFee)||0)/100;
    const totalCost = bp * qty * (1+bf); const totalRevenue = sp * qty * (1-sf); const profit = totalRevenue - totalCost; const pctReturn = totalCost > 0 ? (profit/totalCost*100) : 0;`,
    results: [
      { label: 'Total Cost', expr: "`$${totalCost.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Total Revenue', expr: "`$${totalRevenue.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Profit/Loss', expr: "`${profit>=0?'+':''}$${profit.toLocaleString(undefined,{maximumFractionDigits:2})}`", color: 'profit>=0' },
      { label: 'Return', expr: "`${pctReturn>=0?'+':''}${pctReturn.toFixed(2)}%`", color: 'pctReturn>=0' },
    ],
    faq: [{ q: 'Does this include trading fees?', a: 'Yes, you can enter buy and sell fee percentages to get an accurate profit calculation.' }],
  },
  'ethereum-gas-calculator': {
    inputs: [
      { id: 'gasLimit', label: 'Gas Limit (units)', placeholder: '21000', type: 'number' },
      { id: 'gasPrice', label: 'Gas Price (Gwei)', placeholder: '30', type: 'number' },
      { id: 'ethPrice', label: 'ETH Price (USD)', placeholder: '3500', type: 'number' },
    ],
    calc: `const gl = parseFloat(vals.gasLimit)||0; const gp = parseFloat(vals.gasPrice)||0; const ep = parseFloat(vals.ethPrice)||0;
    const ethCost = gl * gp / 1e9; const usdCost = ethCost * ep;`,
    results: [
      { label: 'Gas Cost (ETH)', expr: 'ethCost.toFixed(8)' },
      { label: 'Gas Cost (USD)', expr: "`$${usdCost.toFixed(4)}`" },
    ],
    faq: [
      { q: 'What is gas in Ethereum?', a: 'Gas is a unit measuring computational effort needed to execute operations on Ethereum. You pay gas fees to validators for processing transactions.' },
      { q: 'How much gas does a simple ETH transfer cost?', a: 'A basic ETH transfer uses 21,000 gas units. More complex operations like token swaps can use 100,000-300,000+ gas.' },
    ],
  },
  'crypto-tax-calculator': {
    inputs: [
      { id: 'proceeds', label: 'Sale Proceeds (USD)', placeholder: '50000', type: 'number' },
      { id: 'costBasis', label: 'Cost Basis (USD)', placeholder: '20000', type: 'number' },
      { id: 'holdPeriod', label: 'Holding Period', placeholder: '', type: 'select', options: ['Short-term (<1 year)', 'Long-term (>1 year)'] },
      { id: 'taxBracket', label: 'Tax Bracket (%)', placeholder: '24', type: 'number' },
    ],
    calc: `const proceeds = parseFloat(vals.proceeds)||0; const basis = parseFloat(vals.costBasis)||0; const gain = proceeds - basis;
    const isLongTerm = vals.holdPeriod === 'Long-term (>1 year)'; const taxRate = isLongTerm ? 15 : (parseFloat(vals.taxBracket)||24); const taxOwed = Math.max(0, gain * taxRate / 100); const afterTax = proceeds - taxOwed;`,
    results: [
      { label: 'Capital Gain', expr: "`$${gain.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Tax Rate', expr: "`${taxRate}%`" },
      { label: 'Est. Tax Owed', expr: "`$${taxOwed.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'After Tax', expr: "`$${afterTax.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
    ],
    faq: [{ q: 'How is crypto taxed?', a: 'In the US, crypto is taxed as property. Short-term gains (<1 year) are taxed at your income tax rate. Long-term gains (>1 year) are taxed at 0%, 15%, or 20% depending on income.' }],
  },
  'staking-rewards-calculator': {
    inputs: [
      { id: 'amount', label: 'Staked Amount (USD)', placeholder: '10000', type: 'number' },
      { id: 'apy', label: 'APY (%)', placeholder: '5', type: 'number' },
      { id: 'years', label: 'Staking Period (Years)', placeholder: '3', type: 'number' },
    ],
    calc: `const amt = parseFloat(vals.amount)||0; const apy = (parseFloat(vals.apy)||0)/100; const yrs = parseInt(vals.years)||0;
    const finalValue = amt * Math.pow(1+apy, yrs); const totalRewards = finalValue - amt; const monthlyReward = amt * apy / 12;`,
    results: [
      { label: 'Final Value', expr: "`$${finalValue.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Total Rewards', expr: "`$${totalRewards.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Monthly Reward', expr: "`$${monthlyReward.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
    ],
    faq: [{ q: 'What is staking?', a: 'Staking is locking crypto in a wallet to support network operations and earn rewards. Think of it like earning interest on a savings account.' }],
  },
  'inflation-calculator': {
    inputs: [
      { id: 'amount', label: 'Amount (USD)', placeholder: '1000', type: 'number' },
      { id: 'rate', label: 'Annual Inflation Rate (%)', placeholder: '3', type: 'number' },
      { id: 'years', label: 'Years', placeholder: '10', type: 'number' },
    ],
    calc: `const amt = parseFloat(vals.amount)||0; const rate = (parseFloat(vals.rate)||0)/100; const yrs = parseInt(vals.years)||0;
    const futureValue = amt * Math.pow(1+rate, yrs); const purchasingPower = amt / Math.pow(1+rate, yrs); const lostPower = amt - purchasingPower;`,
    results: [
      { label: 'Cost in Future Dollars', expr: "`$${futureValue.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Purchasing Power', expr: "`$${purchasingPower.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Purchasing Power Lost', expr: "`$${lostPower.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
    ],
    faq: [{ q: 'What is inflation?', a: 'Inflation is the rate at which the general level of prices rises, eroding purchasing power over time. Bitcoin was designed as a hedge against inflation with its fixed supply.' }],
  },
  'retirement-calculator': {
    inputs: [
      { id: 'current', label: 'Current Savings (USD)', placeholder: '50000', type: 'number' },
      { id: 'monthly', label: 'Monthly Contribution', placeholder: '1000', type: 'number' },
      { id: 'rate', label: 'Expected Return (%)', placeholder: '7', type: 'number' },
      { id: 'years', label: 'Years Until Retirement', placeholder: '25', type: 'number' },
      { id: 'withdrawal', label: 'Monthly Withdrawal Needed', placeholder: '5000', type: 'number' },
    ],
    calc: `const cur = parseFloat(vals.current)||0; const m = parseFloat(vals.monthly)||0; const r = (parseFloat(vals.rate)||0)/100/12; const n = (parseInt(vals.years)||0)*12; const w = parseFloat(vals.withdrawal)||0;
    let bal = cur; for(let i=0;i<n;i++){bal=(bal+m)*(1+r);} const yearsOfWithdrawal = w > 0 ? bal / (w * 12) : Infinity; const totalContrib = cur + m * n;`,
    results: [
      { label: 'Retirement Balance', expr: "`$${bal.toLocaleString(undefined,{maximumFractionDigits:0})}`" },
      { label: 'Total Contributed', expr: "`$${totalContrib.toLocaleString()}`" },
      { label: 'Years of Withdrawals', expr: "`${yearsOfWithdrawal === Infinity ? '∞' : yearsOfWithdrawal.toFixed(1)} years`" },
    ],
    faq: [{ q: 'How much do I need to retire?', a: 'A common rule of thumb is 25x your annual expenses (the 4% rule). This calculator helps you model your specific situation.' }],
  },
  'bitcoin-halving-countdown': {
    inputs: [
      { id: 'currentReward', label: 'Current Block Reward (BTC)', placeholder: '3.125', type: 'number' },
      { id: 'blocksUntil', label: 'Blocks Until Halving', placeholder: '630000', type: 'number' },
    ],
    calc: `const reward = parseFloat(vals.currentReward)||3.125; const blocks = parseInt(vals.blocksUntil)||0;
    const nextReward = reward / 2; const daysUntil = blocks * 10 / 1440; const halvingDate = new Date(Date.now() + daysUntil * 86400000); const dailyNewBtc = reward * 144; const nextDailyNewBtc = nextReward * 144;`,
    results: [
      { label: 'Next Reward', expr: "`${nextReward} BTC`" },
      { label: 'Days Until Halving', expr: "`~${Math.round(daysUntil)} days`" },
      { label: 'Est. Halving Date', expr: "halvingDate.toLocaleDateString()" },
      { label: 'Daily New BTC (Now)', expr: "`${dailyNewBtc} BTC`" },
      { label: 'Daily New BTC (After)', expr: "`${nextDailyNewBtc} BTC`" },
    ],
    faq: [{ q: 'What is the Bitcoin halving?', a: 'Every 210,000 blocks (~4 years), the Bitcoin block reward is cut in half. This reduces new BTC supply and has historically preceded major bull runs.' }],
  },
  'fire-calculator': {
    inputs: [
      { id: 'annualExpenses', label: 'Annual Expenses (USD)', placeholder: '40000', type: 'number' },
      { id: 'savings', label: 'Current Savings (USD)', placeholder: '100000', type: 'number' },
      { id: 'annualSavings', label: 'Annual Savings (USD)', placeholder: '30000', type: 'number' },
      { id: 'returnRate', label: 'Expected Return (%)', placeholder: '7', type: 'number' },
      { id: 'withdrawalRate', label: 'Withdrawal Rate (%)', placeholder: '4', type: 'number' },
    ],
    calc: `const exp = parseFloat(vals.annualExpenses)||0; const sav = parseFloat(vals.savings)||0; const ann = parseFloat(vals.annualSavings)||0; const ret = (parseFloat(vals.returnRate)||0)/100; const wr = (parseFloat(vals.withdrawalRate)||4)/100;
    const fireNumber = wr > 0 ? exp / wr : 0; let bal = sav; let yearsToFire = 0; while(bal < fireNumber && yearsToFire < 100) { bal = (bal + ann) * (1 + ret); yearsToFire++; } const pctToFire = fireNumber > 0 ? (sav / fireNumber * 100) : 0;`,
    results: [
      { label: 'FIRE Number', expr: "`$${fireNumber.toLocaleString()}`" },
      { label: 'Years to FIRE', expr: "`${yearsToFire >= 100 ? '100+' : yearsToFire} years`" },
      { label: 'Progress', expr: "`${pctToFire.toFixed(1)}%`" },
    ],
    faq: [{ q: 'What is the FIRE number?', a: 'Your FIRE number is your annual expenses divided by your safe withdrawal rate (typically 4%). Once your investments reach this amount, you can theoretically retire.' }],
  },
  'mortgage-vs-bitcoin-calculator': {
    inputs: [
      { id: 'extraPayment', label: 'Extra Monthly Payment (USD)', placeholder: '500', type: 'number' },
      { id: 'mortgageRate', label: 'Mortgage Interest Rate (%)', placeholder: '6.5', type: 'number' },
      { id: 'btcReturn', label: 'Expected BTC Annual Return (%)', placeholder: '30', type: 'number' },
      { id: 'years', label: 'Time Horizon (Years)', placeholder: '10', type: 'number' },
    ],
    calc: `const extra = parseFloat(vals.extraPayment)||0; const mr = (parseFloat(vals.mortgageRate)||0)/100; const br = (parseFloat(vals.btcReturn)||0)/100; const yrs = parseInt(vals.years)||0;
    const mortgageSaved = extra * 12 * yrs * (1 + mr/2); const btcInvested = extra * 12 * yrs; let btcValue = 0; for(let i=0;i<yrs*12;i++){btcValue=(btcValue+extra)*(1+br/12);} const winner = btcValue > mortgageSaved ? 'Bitcoin wins' : 'Pay mortgage';`,
    results: [
      { label: 'Mortgage Interest Saved', expr: "`$${mortgageSaved.toLocaleString(undefined,{maximumFractionDigits:0})}`" },
      { label: 'BTC Investment Value', expr: "`$${btcValue.toLocaleString(undefined,{maximumFractionDigits:0})}`" },
      { label: 'Verdict', expr: "winner" },
    ],
    faq: [{ q: 'Should I pay off my mortgage or buy Bitcoin?', a: 'It depends on your risk tolerance. Paying off your mortgage is guaranteed savings; Bitcoin offers potentially higher but uncertain returns.' }],
  },
  'bitcoin-rainbow-chart': {
    inputs: [
      { id: 'btcPrice', label: 'Current BTC Price (USD)', placeholder: '100000', type: 'number' },
      { id: 'daysSinceGenesis', label: 'Days Since Genesis Block', placeholder: '6240', type: 'number' },
    ],
    calc: `const bp = parseFloat(vals.btcPrice)||0; const days = parseInt(vals.daysSinceGenesis)||6240;
    const logPrice = Math.log10(bp); const logRegression = 2.66167155005961 * Math.log10(days) - 17.01593313; const band = logPrice - logRegression; const zone = band > 1.5 ? 'Maximum Bubble' : band > 1 ? 'Sell. Seriously, SELL!' : band > 0.5 ? 'FOMO intensifies' : band > 0 ? 'Is this a bubble?' : band > -0.5 ? 'HODL!' : band > -1 ? 'Still cheap' : band > -1.5 ? 'Accumulate' : 'Fire sale';`,
    results: [
      { label: 'Log Price', expr: 'logPrice.toFixed(4)' },
      { label: 'Log Regression', expr: 'logRegression.toFixed(4)' },
      { label: 'Band Offset', expr: 'band.toFixed(4)' },
      { label: 'Zone', expr: 'zone' },
    ],
    faq: [{ q: 'What is the Bitcoin Rainbow Chart?', a: 'A logarithmic regression chart that overlays color bands on Bitcoin\'s price history. It\'s a fun visualization tool, not financial advice.' }],
  },
  'crypto-portfolio-tracker': {
    inputs: [
      { id: 'btcAmt', label: 'BTC Holdings', placeholder: '0.5', type: 'number' },
      { id: 'btcPrice', label: 'BTC Price', placeholder: '100000', type: 'number' },
      { id: 'ethAmt', label: 'ETH Holdings', placeholder: '10', type: 'number' },
      { id: 'ethPrice', label: 'ETH Price', placeholder: '3500', type: 'number' },
      { id: 'solAmt', label: 'SOL Holdings', placeholder: '50', type: 'number' },
      { id: 'solPrice', label: 'SOL Price', placeholder: '150', type: 'number' },
    ],
    calc: `const btcVal = (parseFloat(vals.btcAmt)||0)*(parseFloat(vals.btcPrice)||0); const ethVal = (parseFloat(vals.ethAmt)||0)*(parseFloat(vals.ethPrice)||0); const solVal = (parseFloat(vals.solAmt)||0)*(parseFloat(vals.solPrice)||0);
    const total = btcVal + ethVal + solVal; const btcPct = total>0?(btcVal/total*100):0; const ethPct = total>0?(ethVal/total*100):0; const solPct = total>0?(solVal/total*100):0;`,
    results: [
      { label: 'Total Portfolio', expr: "`$${total.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'BTC Value', expr: "`$${btcVal.toLocaleString()} (${btcPct.toFixed(1)}%)`" },
      { label: 'ETH Value', expr: "`$${ethVal.toLocaleString()} (${ethPct.toFixed(1)}%)`" },
      { label: 'SOL Value', expr: "`$${solVal.toLocaleString()} (${solPct.toFixed(1)}%)`" },
    ],
    faq: [{ q: 'How should I diversify my crypto portfolio?', a: 'Many investors follow a core-satellite approach: BTC as the core holding (50-70%), with smaller allocations to ETH and other altcoins.' }],
  },
  'bitcoin-fear-greed-index': {
    inputs: [
      { id: 'volatility', label: 'BTC 30-day Volatility (%)', placeholder: '5', type: 'number' },
      { id: 'volume', label: 'Volume vs Average (%)', placeholder: '120', type: 'number' },
      { id: 'social', label: 'Social Media Sentiment (1-100)', placeholder: '65', type: 'number' },
    ],
    calc: `const vol = parseFloat(vals.volatility)||0; const volScore = Math.max(0,Math.min(100, 50 - vol*5)); const vmScore = Math.max(0,Math.min(100, parseFloat(vals.volume)||50)); const social = Math.max(0,Math.min(100, parseFloat(vals.social)||50));
    const index = Math.round((volScore*0.25 + vmScore*0.25 + social*0.5)); const label = index < 20 ? 'Extreme Fear' : index < 40 ? 'Fear' : index < 60 ? 'Neutral' : index < 80 ? 'Greed' : 'Extreme Greed';`,
    results: [
      { label: 'Fear & Greed Score', expr: 'index.toString()' },
      { label: 'Sentiment', expr: 'label' },
      { label: 'Volatility Score', expr: 'volScore.toFixed(0)' },
    ],
    faq: [{ q: 'What is the Fear & Greed Index?', a: 'A composite indicator that measures market sentiment on a scale of 0 (Extreme Fear) to 100 (Extreme Greed).' }],
  },
  'crypto-converter': {
    inputs: [
      { id: 'amount', label: 'Amount', placeholder: '1', type: 'number' },
      { id: 'fromPrice', label: 'From Coin Price (USD)', placeholder: '100000', type: 'number' },
      { id: 'toPrice', label: 'To Coin Price (USD)', placeholder: '3500', type: 'number' },
    ],
    calc: `const amt = parseFloat(vals.amount)||0; const fp = parseFloat(vals.fromPrice)||0; const tp = parseFloat(vals.toPrice)||0;
    const usdValue = amt * fp; const toAmount = tp > 0 ? usdValue / tp : 0; const rate = tp > 0 ? fp / tp : 0;`,
    results: [
      { label: 'USD Value', expr: "`$${usdValue.toLocaleString(undefined,{maximumFractionDigits:2})}`" },
      { label: 'Converted Amount', expr: 'toAmount.toFixed(8)' },
      { label: 'Exchange Rate', expr: "`1 = ${rate.toFixed(6)}`" },
    ],
    faq: [{ q: 'How do I convert between cryptocurrencies?', a: 'The simplest method is to convert via USD value: multiply by the from-coin price, then divide by the to-coin price.' }],
  },
  'bitcoin-supply-calculator': {
    inputs: [
      { id: 'currentBlock', label: 'Current Block Height', placeholder: '890000', type: 'number' },
    ],
    calc: `const block = parseInt(vals.currentBlock)||890000;
    let supply = 0; let reward = 50; let b = 0; while(b < block) { const nextHalving = (Math.floor(b/210000)+1)*210000; const blocksInEra = Math.min(nextHalving, block) - b; supply += blocksInEra * reward; b += blocksInEra; if(b < block) reward /= 2; }
    const maxSupply = 21000000; const remaining = maxSupply - supply; const pctMined = supply / maxSupply * 100; const currentReward = reward;`,
    results: [
      { label: 'BTC Mined', expr: "`${supply.toLocaleString()} BTC`" },
      { label: 'Remaining', expr: "`${remaining.toLocaleString()} BTC`" },
      { label: '% Mined', expr: "`${pctMined.toFixed(4)}%`" },
      { label: 'Current Reward', expr: "`${currentReward} BTC`" },
    ],
    faq: [{ q: 'How many Bitcoin will ever exist?', a: 'Exactly 21 million BTC. The last Bitcoin will be mined around the year 2140.' }],
  },
  'bitcoin-stock-to-flow': {
    inputs: [
      { id: 'supply', label: 'Current Supply (M BTC)', placeholder: '19.8', type: 'number' },
      { id: 'annualFlow', label: 'Annual New BTC', placeholder: '164000', type: 'number' },
      { id: 'btcPrice', label: 'Current BTC Price', placeholder: '100000', type: 'number' },
    ],
    calc: `const supply = (parseFloat(vals.supply)||19.8)*1000000; const flow = parseFloat(vals.annualFlow)||164000; const bp = parseFloat(vals.btcPrice)||0;
    const s2f = flow > 0 ? supply / flow : 0; const modelPrice = Math.exp(-1.84) * Math.pow(s2f, 3.36); const deviation = bp > 0 ? ((bp - modelPrice) / modelPrice * 100) : 0;`,
    results: [
      { label: 'S2F Ratio', expr: 's2f.toFixed(2)' },
      { label: 'Model Price', expr: "`$${modelPrice.toLocaleString(undefined,{maximumFractionDigits:0})}`" },
      { label: 'Actual vs Model', expr: "`${deviation>=0?'+':''}${deviation.toFixed(1)}%`", color: 'deviation>=0' },
    ],
    faq: [{ q: 'What is Stock-to-Flow?', a: 'S2F measures scarcity by dividing existing supply by annual new production. Higher S2F = scarcer asset. Gold has S2F ~62; Bitcoin surpassed gold after the 2024 halving.' }],
  },
  'crypto-market-cap-calculator': {
    inputs: [
      { id: 'currentPrice', label: 'Current Price (USD)', placeholder: '100000', type: 'number' },
      { id: 'supply', label: 'Circulating Supply', placeholder: '19800000', type: 'number' },
      { id: 'targetPrice', label: 'Target Price (USD)', placeholder: '500000', type: 'number' },
    ],
    calc: `const cp = parseFloat(vals.currentPrice)||0; const s = parseFloat(vals.supply)||0; const tp = parseFloat(vals.targetPrice)||0;
    const currentMcap = cp * s; const targetMcap = tp * s; const multiplier = cp > 0 ? tp / cp : 0; const goldMcap = 16e12; const vsGold = targetMcap / goldMcap * 100;`,
    results: [
      { label: 'Current Market Cap', expr: "`$${(currentMcap/1e12).toFixed(2)}T`" },
      { label: 'Target Market Cap', expr: "`$${(targetMcap/1e12).toFixed(2)}T`" },
      { label: 'Required Multiplier', expr: "`${multiplier.toFixed(2)}x`" },
      { label: '% of Gold Market Cap', expr: "`${vsGold.toFixed(1)}%`" },
    ],
    faq: [{ q: 'Why does market cap matter?', a: 'Market cap helps assess if a price target is realistic. A $1M Bitcoin would have a $20T market cap — larger than gold but not unreasonable long-term.' }],
  },
};

// Generate page files
const appDir = path.join(__dirname, '..', 'app');

for (const [slug, tmpl] of Object.entries(CALCULATOR_TEMPLATES)) {
  const dir = path.join(appDir, slug);
  const file = path.join(dir, 'page.tsx');
  
  // Skip if already exists (custom implementation)
  if (fs.existsSync(file)) {
    console.log(`SKIP ${slug} (custom exists)`);
    continue;
  }

  fs.mkdirSync(dir, { recursive: true });

  const selectInputs = tmpl.inputs.filter(i => i.type === 'select');
  const numberInputs = tmpl.inputs.filter(i => i.type === 'number');
  
  const stateLines = tmpl.inputs.map(i => `  const [${i.id}, set${i.id[0].toUpperCase()+i.id.slice(1)}] = useState('${i.placeholder}');`).join('\n');
  const valsObj = tmpl.inputs.map(i => `${i.id}`).join(', ');
  
  const inputJSX = tmpl.inputs.map(i => {
    if (i.type === 'select') {
      return `        <div>
          <label className="block text-sm text-[#888] mb-1">${i.label}</label>
          <select className="input" value={${i.id}} onChange={e => set${i.id[0].toUpperCase()+i.id.slice(1)}(e.target.value)}>
            ${i.options.map(o => `<option value="${o}">${o}</option>`).join('\n            ')}
          </select>
        </div>`;
    }
    return `        <div>
          <label className="block text-sm text-[#888] mb-1">${i.label}</label>
          <input className="input" type="number" placeholder="${i.placeholder}" value={${i.id}} onChange={e => set${i.id[0].toUpperCase()+i.id.slice(1)}(e.target.value)} />
        </div>`;
  }).join('\n');

  const resultsJSX = tmpl.results.map(r => {
    const colorClass = r.color ? ` \${${r.color} ? 'text-[#4ade80]' : 'text-red-500'}` : ' text-white';
    return `          <div className="text-center"><div className="text-[#888] text-xs">${r.label}</div><div className={\`text-xl font-bold${colorClass}\`}>{${r.expr}}</div></div>`;
  }).join('\n');

  const faqJSX = tmpl.faq ? JSON.stringify(tmpl.faq) : '[]';

  const content = `'use client';
import { useState } from 'react';
import CalcLayout from '@/components/CalcLayout';

export default function Page() {
${stateLines}

  const vals = { ${valsObj} };
  ${tmpl.calc}

  return (
    <CalcLayout slug="${slug}" faq={${faqJSX}}>
      <div className="grid md:grid-cols-2 gap-4">
${inputJSX}
      </div>
      <div className="mt-6 grid grid-cols-2 md:grid-cols-${Math.min(tmpl.results.length, 4)} gap-4">
${resultsJSX}
      </div>
    </CalcLayout>
  );
}
`;

  fs.writeFileSync(file, content);
  console.log(`GENERATED ${slug}`);
}

console.log('\\nDone! All calculator pages generated.');
