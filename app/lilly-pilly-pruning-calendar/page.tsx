import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Toc from '@/components/Toc'
import CareSpecs from '@/components/CareSpecs'
import FAQAccordion from '@/components/FAQAccordion'
import AdPlaceholder from '@/components/AdPlaceholder'
import RelatedGuidesGrid from '@/components/RelatedGuidesGrid'

const tocSections = [{ id: 'quick-answer', title: 'Quick Answer' }, { id: 'monthly-calendar', title: 'Monthly Calendar' }, { id: 'seasonal-guide', title: 'Seasonal Guide' }, { id: 'techniques', title: 'Techniques' }, { id: 'faq', title: 'FAQ' }]
const customFaqs = [
  { q: 'What month should I prune lilly pilly?', a: 'The main prune is in spring after flowering, usually September to November in southern Australia. Avoid heavy pruning in late autumn in frost-prone areas.' },
  { q: 'Can you prune lilly pilly in summer?', a: 'Yes, light summer trimming is fine. It maintains shape and controls vigorous growth. Avoid heavy cuts in extreme heat.' },
  { q: 'Can you prune lilly pilly in autumn?', a: 'Light autumn tidying is acceptable, but avoid heavy pruning. Heavy cuts in late autumn produce tender new growth vulnerable to frost damage.' },
  { q: 'Can you prune lilly pilly in winter?', a: 'Winter is for minimal pruning only — structural cuts or shaping. Avoid major pruning when plants are dormant or frost is likely.' },
  { q: 'How do I prune an overgrown lilly pilly?', a: 'Renovate gradually over 2–3 seasons rather than cutting back hard all at once. Each season, reduce height and width by up to one-third. Spring timing is best.' },
  { q: 'Should I remove lilly pilly flowers?', a: 'Optional. Removing flowers before fruit set maintains a formal hedge appearance. Leaving them produces berries for wildlife and culinary use.' },
  { q: 'How often should I trim a lilly pilly hedge?', a: 'For formal hedges, trim 2–3 times per year. For informal screens, once annually may suffice. Light, frequent trims are better than infrequent heavy cuts.' },
  { q: 'What tools do I need to prune lilly pilly?', a: 'Handheld hedge shears or secateurs for small hedges, powered trimmers for larger ones. Keep tools sharp and clean. Disinfect between plants to prevent disease spread.' },
]
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', name: 'Lilly Pilly Pruning Calendar', description: 'Month-by-month pruning guide for lilly pilly.', url: 'https://lillypillyguide.org/lilly-pilly-pruning-calendar' },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lillypillyguide.org/' }, { '@type': 'ListItem', position: 2, name: 'Lilly Pilly Pruning Calendar', item: 'https://lillypillyguide.org/lilly-pilly-pruning-calendar' }] },
    { '@type': 'FAQPage', mainEntity: customFaqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) },
  ],
}
export default function PruningCalendarPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="flex-grow">
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 border-b border-green-200">
          <div className="section-container">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 mb-4 inline-block">← Back to Lilly Pilly Guide</Link>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Lilly Pilly Pruning Calendar</h1>
            <p className="text-lg text-gray-700 mb-6 max-w-3xl">Month-by-month pruning guide for lilly pilly in Australia — seasonal tasks, timing, and techniques for healthy hedges and screens.</p>
            <div className="bg-white/80 rounded-lg p-4 max-w-3xl">
              <h3 className="font-semibold text-gray-900 mb-2">Quick take</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Main prune: Spring after flowering (Sept–Nov)</li>
                <li>• Light trims: Summer and early autumn</li>
                <li>• AU scene: If you get occasional frost, avoid heavy pruning right before cold snaps and let new growth harden</li>
                <li>• Avoid heavy cuts in late autumn</li>
                <li>• Minimal pruning in winter</li>
              </ul>
            </div>
          </div>
        </section>
        <Toc sections={tocSections} />
        <section className="section-container" id="quick-answer">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Answer: Spring Main, Summer Light</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">The best time for major lilly pilly pruning is spring after flowering (September–November in southern Australia). Summer supports light trims for shape maintenance. Avoid heavy pruning in late autumn when frost risk approaches. Winter is for minimal structural cuts only.</p>
            <p className="text-gray-700 leading-relaxed"><strong>What to do:</strong> Plan your main pruning for spring after flowering finishes. Schedule light maintenance trims for summer. Stop heavy cuts by early autumn in frost areas.</p>
          </div>
        </section>
        <section className="section-container" id="monthly-calendar">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Monthly Pruning Calendar (Southern Australia)</h2>
          <div className="prose prose-gray max-w-3xl">
            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 rounded-lg text-sm">
                <thead className="bg-gray-50"><tr><th className="text-left px-3 py-2 font-semibold border-b border-gray-200">Month</th><th className="text-left px-3 py-2 font-semibold border-b border-gray-200">Task</th></tr></thead>
                <tbody>
                  <tr className="border-b border-gray-100 bg-green-50"><td className="px-3 py-2 font-medium">September</td><td className="px-3 py-2">Main prune after flowering. Shape new growth.</td></tr>
                  <tr className="border-b border-gray-100"><td className="px-3 py-2 font-medium">October</td><td className="px-3 py-2">Continue main prune. Tip-prune for density.</td></tr>
                  <tr className="border-b border-gray-100"><td className="px-3 py-2 font-medium">November</td><td className="px-3 py-2">Complete main prune. Watch for psyllid.</td></tr>
                  <tr className="border-b border-gray-100"><td className="px-3 py-2 font-medium">December</td><td className="px-3 py-2">Light trim if needed. Monitor pests.</td></tr>
                  <tr className="border-b border-gray-100"><td className="px-3 py-2 font-medium">January</td><td className="px-3 py-2">Light trim for shape. Heatwave priority: watering.</td></tr>
                  <tr className="border-b border-gray-100"><td className="px-3 py-2 font-medium">February</td><td className="px-3 py-2">Light trim. Prepare for autumn slowdown.</td></tr>
                  <tr className="border-b border-gray-100"><td className="px-3 py-2 font-medium">March</td><td className="px-3 py-2">Gentle tidy only. Avoid heavy cuts.</td></tr>
                  <tr className="border-b border-gray-100"><td className="px-3 py-2 font-medium">April</td><td className="px-3 py-2">Minimal pruning. Prepare for frost.</td></tr>
                  <tr className="border-b border-gray-100"><td className="px-3 py-2 font-medium">May</td><td className="px-3 py-2">Minimal pruning only.</td></tr>
                  <tr className="border-b border-gray-100"><td className="px-3 py-2 font-medium">June</td><td className="px-3 py-2">No pruning (frost risk). Assess hedge shape.</td></tr>
                  <tr className="border-b border-gray-100"><td className="px-3 py-2 font-medium">July</td><td className="px-3 py-2">No pruning (frost risk). Planning phase.</td></tr>
                  <tr><td className="px-3 py-2 font-medium">August</td><td className="px-3 py-2">No pruning. Prepare for spring flush.</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <AdPlaceholder slot="mid-content" />
        <CareSpecs specs={[{ label: 'Main prune', value: 'Sept–Nov (Spring)', detail: 'After flowering' }, { label: 'Light trims', value: 'Dec–Feb (Summer)', detail: 'Shape maintenance' }, { label: 'Autumn', value: 'Gentle tidy', detail: 'Avoid heavy cuts' }, { label: 'Winter', value: 'Minimal', detail: 'Frost protection' }]} />
        <div id="faq"><FAQAccordion faqs={customFaqs} /></div>
        <AdPlaceholder slot="after-faq" />
        <RelatedGuidesGrid guides={[{ title: 'Lilly Pilly Hedge Spacing & Pruning', slug: 'lilly-pilly-hedge-spacing-pruning', description: 'Complete hedge guide.' }, { title: 'How to Grow Lilly Pilly', slug: 'how-to-grow-lilly-pilly', description: 'Planting and care.' }, { title: 'Lilly Pilly Negatives & Problems', slug: 'lilly-pilly-negatives-problems', description: 'Maintenance considerations.' }, { title: 'Lilly Pilly Pests & Diseases', slug: 'lilly-pilly-pests-diseases', description: 'Post-pruning care.' }, { title: 'Best Lilly Pilly Varieties', slug: 'best-lilly-pilly-varieties', description: 'Pruning by variety.' }, { title: 'Lilly Pilly Watering Guide', slug: 'lilly-pilly-watering-guide', description: 'Watering after pruning.' }]} />
      </main>
      <Footer />
    </>
  )
}
export const metadata = { title: 'Lilly Pilly Pruning Calendar | Month-by-Month Guide', description: 'Month-by-month pruning guide for lilly pilly in Australia — seasonal tasks, timing, and techniques.', alternates: { canonical: '/lilly-pilly-pruning-calendar' }, }
