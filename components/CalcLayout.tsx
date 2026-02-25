import type { Metadata } from 'next';
import AdZone from './AdZone';
import Link from 'next/link';
import { CALCULATORS } from '@/lib/calculators';

export default function CalcLayout({ slug, children, faq }: { slug: string; children: React.ReactNode; faq?: { q: string; a: string }[] }) {
  const calc = CALCULATORS.find(c => c.slug === slug)!;
  const related = CALCULATORS.filter(c => c.slug !== slug && c.category === calc.category).slice(0, 4);

  return (
    <>
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{calc.h1}</h1>
      <p className="text-[#888] mb-6">{calc.description}</p>
      <AdZone />
      <div className="card mb-6">{children}</div>
      <AdZone size="300x250" />
      {faq && faq.length > 0 && (
        <section className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
          {faq.map((f, i) => (
            <div key={i} className="card mb-3">
              <h3 className="font-bold text-[#f7931a]">{f.q}</h3>
              <p className="text-[#999] text-sm mt-1">{f.a}</p>
            </div>
          ))}
        </section>
      )}
      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-bold mb-3">Related Calculators</h2>
          <div className="grid grid-cols-2 gap-3">
            {related.map(r => (
              <Link key={r.slug} href={`/${r.slug}`} className="card hover:border-[#f7931a] transition-colors text-sm">
                <span className="font-bold">{r.h1}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
      <AdZone />
    </>
  );
}
