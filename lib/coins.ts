export interface Coin {
  id: string;
  name: string;
  symbol: string;
  slug: string;
  color: string;
}

export const coins: Coin[] = [
  { id: "bitcoin", name: "Bitcoin", symbol: "BTC", slug: "bitcoin", color: "#f7931a" },
  { id: "ethereum", name: "Ethereum", symbol: "ETH", slug: "ethereum", color: "#627eea" },
  { id: "solana", name: "Solana", symbol: "SOL", slug: "solana", color: "#00ffa3" },
  { id: "cardano", name: "Cardano", symbol: "ADA", slug: "cardano", color: "#0033ad" },
  { id: "xrp", name: "XRP", symbol: "XRP", slug: "xrp", color: "#00aae4" },
  { id: "dogecoin", name: "Dogecoin", symbol: "DOGE", slug: "dogecoin", color: "#c2a633" },
  { id: "polkadot", name: "Polkadot", symbol: "DOT", slug: "polkadot", color: "#e6007a" },
  { id: "avalanche", name: "Avalanche", symbol: "AVAX", slug: "avalanche-2", color: "#e84142" },
  { id: "chainlink", name: "Chainlink", symbol: "LINK", slug: "chainlink", color: "#2a5ada" },
  { id: "polygon", name: "Polygon", symbol: "MATIC", slug: "matic-network", color: "#8247e5" },
  { id: "litecoin", name: "Litecoin", symbol: "LTC", slug: "litecoin", color: "#bfbbbb" },
  { id: "shiba-inu", name: "Shiba Inu", symbol: "SHIB", slug: "shiba-inu", color: "#fda32b" },
  { id: "tron", name: "TRON", symbol: "TRX", slug: "tron", color: "#ff0013" },
  { id: "uniswap", name: "Uniswap", symbol: "UNI", slug: "uniswap", color: "#ff007a" },
  { id: "stellar", name: "Stellar", symbol: "XLM", slug: "stellar", color: "#14b6e7" },
  { id: "cosmos", name: "Cosmos", symbol: "ATOM", slug: "cosmos", color: "#2e3148" },
  { id: "near", name: "NEAR Protocol", symbol: "NEAR", slug: "near", color: "#00c08b" },
  { id: "aptos", name: "Aptos", symbol: "APT", slug: "aptos", color: "#4cd7c3" },
  { id: "sui", name: "Sui", symbol: "SUI", slug: "sui", color: "#6fbcf0" },
  { id: "pepe", name: "Pepe", symbol: "PEPE", slug: "pepe", color: "#3d9b3d" },
];

export const fiats = ["USD", "EUR", "GBP", "JPY", "CAD", "AUD", "CHF", "INR", "BRL", "MXN"];

// Page types we generate
export type PageType = "converter" | "dca" | "profit" | "mining" | "comparison";

export interface PageDef {
  slug: string;
  title: string;
  description: string;
  h1: string;
  type: PageType;
  coin?: Coin;
  fiat?: string;
  coinA?: Coin;
  coinB?: Coin;
}

export function generateAllPages(): PageDef[] {
  const pages: PageDef[] = [];

  // 1. [Coin] to USD converter (20 coins)
  for (const coin of coins) {
    pages.push({
      slug: `${coin.id}-to-usd`,
      title: `${coin.name} (${coin.symbol}) to USD Calculator | Live Price Converter`,
      description: `Convert ${coin.name} (${coin.symbol}) to US Dollars instantly. Free real-time ${coin.symbol}/USD calculator with live prices.`,
      h1: `${coin.name} to USD Calculator`,
      type: "converter",
      coin,
      fiat: "USD",
    });
  }

  // 2. [Coin] DCA Calculator (top 10)
  for (const coin of coins.slice(0, 10)) {
    pages.push({
      slug: `${coin.id}-dca-calculator`,
      title: `${coin.name} DCA Calculator | Dollar Cost Average ${coin.symbol}`,
      description: `Calculate your ${coin.name} dollar cost averaging returns. See how DCA into ${coin.symbol} would have performed over time.`,
      h1: `${coin.name} DCA Calculator`,
      type: "dca",
      coin,
    });
  }

  // 3. [Coin] Profit Calculator (top 10)
  for (const coin of coins.slice(0, 10)) {
    pages.push({
      slug: `${coin.id}-profit-calculator`,
      title: `${coin.name} Profit Calculator | ${coin.symbol} Investment Returns`,
      description: `Calculate your ${coin.name} investment profit and loss. Enter your buy price and amount to see your ${coin.symbol} gains.`,
      h1: `${coin.name} Profit Calculator`,
      type: "profit",
      coin,
    });
  }

  // 4. Bitcoin mining calculator
  pages.push({
    slug: "bitcoin-mining-calculator",
    title: "Bitcoin Mining Calculator | BTC Mining Profitability 2025",
    description: "Calculate Bitcoin mining profitability with our free mining calculator. Enter your hash rate, power costs, and pool fees.",
    h1: "Bitcoin Mining Profitability Calculator",
    type: "mining",
    coin: coins[0],
  });

  // 5. Cross-crypto comparisons (5 popular pairs)
  const pairs: [number, number][] = [[0,1],[0,2],[1,2],[0,4],[0,5]];
  for (const [a, b] of pairs) {
    pages.push({
      slug: `${coins[a].id}-vs-${coins[b].id}`,
      title: `${coins[a].name} vs ${coins[b].name} | ${coins[a].symbol} vs ${coins[b].symbol} Comparison`,
      description: `Compare ${coins[a].name} and ${coins[b].name}. Side-by-side ${coins[a].symbol} vs ${coins[b].symbol} analysis with price, market cap, and ROI.`,
      h1: `${coins[a].name} vs ${coins[b].name}`,
      type: "comparison",
      coinA: coins[a],
      coinB: coins[b],
    });
  }

  return pages;
}
