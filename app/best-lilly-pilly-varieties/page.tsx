import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Toc from '@/components/Toc'
import SelectorDecisionTable from '@/components/SelectorDecisionTable'
import CareSpecs from '@/components/CareSpecs'
import FAQAccordion from '@/components/FAQAccordion'
import AdPlaceholder from '@/components/AdPlaceholder'
import RelatedGuidesGrid from '@/components/RelatedGuidesGrid'

const tocSections = [
  { id: 'quick-answer', title: 'Quick Answer' },
  { id: 'popular-varieties', title: 'Popular Varieties' },
  { id: 'comparison', title: 'Comparison Table' },
  { id: 'choosing', title: 'How to Choose' },
  { id: 'faq', title: 'FAQ' },
]

const customFaqs = [
  { q: 'What is the best lilly pilly for hedges?', a: 'Syzygium australe varieties are widely recommended for hedges due to their dense growth and availability. They respond well to pruning and maintain good colour.' },
  { q: 'Which lilly pilly is most psyllid resistant?', a: 'Some newer Syzygium australe cultivars are bred for improved psyllid resistance. Ask at local nurseries for current recommendations as breeding continues.' },
  { q: 'What is the smallest lilly pilly variety?', a: `Dwarf forms like Syzygium australe 'Tiny Trev' and 'Sublime' stay under 1m with minimal pruning. Ideal for small gardens and containers.` },
  { q: 'What is the fastest growing lilly pilly?', a: 'Waterhousea floribunda (Weeping Lilly Pilly) is among the fastest, often reaching 2m+ per year in ideal conditions. Requires regular pruning to manage size.' },
  { q: 'Which lilly pilly is best for screening?', a: 'Tall Syzygium australe varieties and Waterhousea floribunda are popular screening choices. Consider mature height, width, and psyllid resistance.' },
  { q: 'Are there different types of lilly pilly?', a: 'Yes, lilly pilly refers to multiple species: Syzygium (brush cherry, riberry), Waterhousea (weeping lilly pilly), and Acmena (lilly pilly). Each has different characteristics.' },
  { q: 'What lilly pilly is best for pots?', a: `Dwarf varieties like 'Tiny Trev' and 'Sublime' are suited to containers. Use quality potting mix and regular watering and fertilising.` },
  { q: 'Do all lilly pilly varieties have edible fruit?', a: 'Most produce edible fruit, but flavour and texture vary. Riberry (Syzygium luehmannii) is considered one of the best for eating.' },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'Best Lilly Pilly Varieties',
      description: 'Compare popular lilly pilly varieties for Australian gardens.',
      url: 'https://lillypillyguide.org/best-lilly-pilly-varieties',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lillypillyguide.org/' },
        { '@type': 'ListItem', position: 2, name: 'Best Lilly Pilly Varieties', item: 'https://lillypillyguide.org/best-lilly-pilly-varieties' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: customFaqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
    },
  ],
}

export default function BestLillyPillyVarietiesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="flex-grow">
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 border-b border-green-200">
          <div className="section-container">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 mb-4 inline-block">← Back to Lilly Pilly Guide</Link>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Best Lilly Pilly Varieties</h1>
            <p className="text-lg text-gray-700 mb-6 max-w-3xl">Compare popular lilly pilly varieties for Australian gardens. Learn about height, growth rate, psyllid resistance, and best uses to choose the right variety for your space.</p>
            <div className="bg-white/80 rounded-lg p-4 max-w-3xl">
              <h3 className="font-semibold text-gray-900 mb-2">Quick take</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Syzygium australe: most popular for hedges</li>
                <li>• Dwarf forms available for small spaces</li>
                <li>• AU scene: If you&apos;re on clay soil, focus on drainage and avoid &apos;wet feet&apos;—mulch helps, but drainage matters more</li>
                <li>• Check psyllid resistance for your area</li>
                <li>• Riberry for edible fruit</li>
              </ul>
            </div>
          </div>
        </section>

        <Toc sections={tocSections} />

        <section className="section-container" id="quick-answer">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Answer: Match Variety to Goal</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">For most Australian hedges, Syzygium australe varieties offer reliable performance. For small spaces, choose dwarf forms. For fast screening, Weeping Lilly Pilly grows quickly but requires more pruning. For edible fruit, Riberry (Syzygium luehmannii) is a top choice.</p>
            <p className="text-gray-700 leading-relaxed"><strong>What to do:</strong> Identify your primary goal (hedge, screen, fruit, or compact size), then check local availability and psyllid resistance for your area.</p>
          </div>
        </section>

        <section className="section-container" id="popular-varieties">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Popular Varieties Overview</h2>
          <div className="prose prose-gray max-w-3xl">
            <div className="overflow-x-auto my-6">
              <table className="w-full border border-gray-200 rounded-lg text-sm">
                <thead className="bg-gray-50"><tr><th className="text-left px-4 py-3 font-semibold border-b border-gray-200">Variety</th><th className="text-left px-4 py-3 font-semibold border-b border-gray-200">Mature Height</th><th className="text-left px-4 py-3 font-semibold border-b border-gray-200">Best For</th></tr></thead>
                <tbody>
                  <tr className="border-b border-gray-100"><td className="px-4 py-3">Syzygium australe</td><td className="px-4 py-3">3–5m</td><td className="px-4 py-3">Hedges, screening</td></tr>
                  <tr className="border-b border-gray-100"><td className="px-4 py-3">Syzygium australe dwarf forms</td><td className="px-4 py-3">0.5–1m</td><td className="px-4 py-3">Small gardens, pots</td></tr>
                  <tr className="border-b border-gray-100"><td className="px-4 py-3">Syzygium luehmannii (Riberry)</td><td className="px-4 py-3">5–10m</td><td className="px-4 py-3">Edible fruit, screening</td></tr>
                  <tr className="border-b border-gray-100"><td className="px-4 py-3">Waterhousea floribunda</td><td className="px-4 py-3">5–15m</td><td className="px-4 py-3">Fast screening</td></tr>
                  <tr><td className="px-4 py-3">Acmena smithii</td><td className="px-4 py-3">3–6m</td><td className="px-4 py-3">Hedges, coastal areas</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <AdPlaceholder slot="mid-content" />

        <SelectorDecisionTable options={[
          { goal: 'Formal hedge (1–2m)', recommended: 'Syzygium australe varieties', alternative: 'Acmena smithii' },
          { goal: 'Small courtyard/pots', recommended: 'Dwarf Syzygium australe (Tiny Trev, Sublime)', alternative: 'Acmena smithii minor' },
          { goal: 'Fast screening', recommended: 'Waterhousea floribunda', alternative: 'Tall Syzygium australe' },
          { goal: 'Edible fruit', recommended: 'Syzygium luehmannii (Riberry)', alternative: 'Syzygium australe' },
          { goal: 'Coastal garden', recommended: 'Acmena smithii', alternative: 'Syzygium australe (with protection)' },
          { goal: 'Low maintenance', recommended: 'Dwarf or slower-growing varieties', alternative: 'Informal screening styles' },
        ]} />

        <div id="faq"><FAQAccordion faqs={customFaqs} /></div>
        <AdPlaceholder slot="after-faq" />

        <RelatedGuidesGrid guides={[
          { title: 'Lilly Pilly Hedge Spacing & Pruning', slug: 'lilly-pilly-hedge-spacing-pruning', description: 'Planning your hedge layout.' },
          { title: 'How to Grow Lilly Pilly', slug: 'how-to-grow-lilly-pilly', description: 'Planting and care guide.' },
          { title: 'Lilly Pilly Negatives & Problems', slug: 'lilly-pilly-negatives-problems', description: 'Understanding maintenance needs.' },
          { title: 'Can You Eat Lilly Pilly Fruit?', slug: 'can-you-eat-lilly-pilly-fruit', description: 'Edible variety guide.' },
          { title: 'Lilly Pilly Pests & Diseases', slug: 'lilly-pilly-pests-diseases', description: 'Psyllid resistance information.' },
          { title: 'Are Lilly Pilly Roots Invasive?', slug: 'lilly-pilly-roots-invasive', description: 'Spacing for different varieties.' },
        ]} />
      </main>
      <Footer />
    </>
  )
}

export const metadata = {
  title: 'Best Lilly Pilly Varieties | Compare & Choose',
  description: 'Compare popular lilly pilly varieties for Australian gardens — height, growth rate, psyllid resistance, and best uses.',
  alternates: { canonical: '/best-lilly-pilly-varieties' },
}
