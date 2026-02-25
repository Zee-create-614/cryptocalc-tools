import { generateAllPages } from "@/lib/coins";
import type { Metadata } from "next";
import ConverterCalc from "@/components/ConverterCalc";
import DCACalc from "@/components/DCACalc";
import ProfitCalc from "@/components/ProfitCalc";
import MiningCalc from "@/components/MiningCalc";
import AffiliateBox from "@/components/AffiliateBox";
import AdSlot from "@/components/AdSlot";

const allPages = generateAllPages();

export async function generateStaticParams() {
  return allPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const page = allPages.find((p) => p.slug === params.slug);
  if (!page) return { title: "Not Found" };
  return { title: page.title, description: page.description };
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            <h3 className="text-lg font-semibold text-white mb-2">{page.coinA.name} vs {page.coinB.name}</h3>
            <p>Both {page.coinA.name} and {page.coinB.name} are popular cryptocurrencies with different use cases and investment potential. Compare prices side by side above.</p>
          </div>
        </div>
      )}

      <AffiliateBox coin={page.coin?.name || page.coinA?.name} />
      <AdSlot slot="mid-content" />

      <div className="mt-8 border-t border-gray-800 pt-6">
        <h3 className="text-lg font-semibold text-white mb-3">More Crypto Calculators</h3>
        <div className="flex flex-wrap gap-2">
          {allPages.filter(p => p.slug !== page.slug).slice(0, 12).map((p) => (
            <a key={p.slug} href={`/${p.slug}`} className="text-sm bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded-full text-gray-300 hover:text-white transition">
              {p.h1}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
