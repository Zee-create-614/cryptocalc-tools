import { generateAllPages } from "@/lib/coins";
import type { Metadata } from "next";
import ConverterCalc from "@/components/ConverterCalc";
import DCACalc from "@/components/DCACalc";
import ProfitCalc from "@/components/ProfitCalc";
import MiningCalc from "@/components/MiningCalc";
import AffiliateBox from "@/components/AffiliateBox";
import AdSlot from "@/components/AdSlot";

const allPages = generateAllPages();

export function generateStaticParams() {
  return allPages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = allPages.find((p) => p.slug === params.slug);
  if (!page) return { title: "Not Found" };
  return {
    title: page.title,
    description: page.description,
  };
}

export default function ToolPage({ params }: { params: { slug: string } }) {
  const page = allPages.find((p) => p.slug === params.slug);
  if (!page) return <div className="text-center py-20"><h1 className="text-2xl">Page not found</h1></div>;

  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{page.h1}</h1>
      <p className="text-gray-400 mb-6">{page.description}</p>

      {page.type === "converter" && page.coin && (
        <ConverterCalc coinId={page.coin.id} symbol={page.coin.symbol} fiat={page.fiat || "USD"} />
      )}
      {page.type === "dca" && page.coin && (
        <DCACalc symbol={page.coin.symbol} coinName={page.coin.name} />
      )}
      {page.type === "profit" && page.coin && (
        <ProfitCalc coinId={page.coin.id} symbol={page.coin.symbol} coinName={page.coin.name} />
      )}
      {page.type === "mining" && <MiningCalc />}
      {page.type === "comparison" && page.coinA && page.coinB && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 my-4">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">{page.coinA.name} ({page.coinA.symbol})</h3>
              <ConverterCalc coinId={page.coinA.id} symbol={page.coinA.symbol} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">{page.coinB.name} ({page.coinB.symbol})</h3>
              <ConverterCalc coinId={page.coinB.id} symbol={page.coinB.symbol} />
            </div>
          </div>
          <div className="mt-6 text-sm text-gray-300 leading-relaxed">
            <h3 className="text-lg font-semibold text-white mb-2">{page.coinA.name} vs {page.coinB.name}: Which is Better?</h3>
            <p>
              Both {page.coinA.name} and {page.coinB.name} are popular cryptocurrencies, but they serve different purposes.
              {page.coinA.name} ({page.coinA.symbol}) and {page.coinB.name} ({page.coinB.symbol}) differ in market cap,
              technology, use cases, and investment potential. Use the converters above to compare current prices.
            </p>
          </div>
        </div>
      )}

      <AffiliateBox coin={page.coin?.name || page.coinA?.name} />
      <AdSlot slot="mid-content" />

      {/* SEO content section */}
      <div className="mt-8 prose prose-invert max-w-none">
        <h2 className="text-2xl font-bold text-white mb-3">Frequently Asked Questions</h2>
        <div className="space-y-4 text-sm text-gray-300">
          {page.type === "converter" && page.coin && (
            <>
              <div>
                <h3 className="font-semibold text-white">How much is 1 {page.coin.symbol} in USD?</h3>
                <p>Use the calculator above to see the live {page.coin.name} to USD exchange rate. Prices update in real-time from CoinGecko.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white">Where can I buy {page.coin.name}?</h3>
                <p>You can buy {page.coin.symbol} on popular exchanges like Coinbase, Binance, and Kraken. We recommend starting with Coinbase for beginners.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white">Is {page.coin.name} a good investment?</h3>
                <p>Cryptocurrency investments carry significant risk. Always do your own research and never invest more than you can afford to lose. Consider dollar cost averaging to reduce volatility risk.</p>
              </div>
            </>
          )}
          {page.type === "dca" && page.coin && (
            <>
              <div>
                <h3 className="font-semibold text-white">What is the best DCA strategy for {page.coin.symbol}?</h3>
                <p>Most investors find weekly DCA works well for {page.coin.name}. A consistent $25-$100 weekly investment helps smooth out volatility over time.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white">How do I set up automatic {page.coin.symbol} purchases?</h3>
                <p>Both Coinbase and Binance offer recurring buy features. Set your amount, frequency, and payment method to automate your {page.coin.name} DCA strategy.</p>
              </div>
            </>
          )}
          {page.type === "profit" && page.coin && (
            <>
              <div>
                <h3 className="font-semibold text-white">How do I calculate my {page.coin.symbol} profit?</h3>
                <p>Enter your buy price and quantity above. The calculator automatically fetches the live {page.coin.name} price and shows your profit or loss.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white">Do I owe taxes on {page.coin.symbol} profits?</h3>
                <p>In most countries, cryptocurrency gains are taxable. Consult a tax professional for advice specific to your situation.</p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Internal links */}
      <div className="mt-8 border-t border-gray-800 pt-6">
        <h3 className="text-lg font-semibold text-white mb-3">More Crypto Calculators</h3>
        <div className="flex flex-wrap gap-2">
          {allPages.filter(p => p.slug !== page.slug).slice(0, 12).map((p) => (
            <a key={p.slug} href={`/${p.slug}`}
              className="text-sm bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded-full text-gray-300 hover:text-white transition">
              {p.h1}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
