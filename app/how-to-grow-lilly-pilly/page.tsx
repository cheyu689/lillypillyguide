import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Toc from '@/components/Toc'
import CareSpecs from '@/components/CareSpecs'
import FAQAccordion from '@/components/FAQAccordion'
import AdPlaceholder from '@/components/AdPlaceholder'
import RelatedGuidesGrid from '@/components/RelatedGuidesGrid'

const tocSections = [{ id: 'quick-answer', title: 'Quick Answer' }, { id: 'planting', title: 'Planting Steps' }, { id: 'care', title: 'Ongoing Care' }, { id: 'faq', title: 'FAQ' }]
const customFaqs = [
  { q: 'How do you plant a lilly pilly?', a: 'Dig a hole twice as wide as the root ball. Position at the same depth as in the container. Backfill with soil mixed with compost. Water well and mulch.' },
  { q: 'How often do you water lilly pilly?', a: 'Water daily for first 1–2 weeks, then every 2–3 days for 6–10 weeks to establish. After establishment, water 1–2 times per week in dry periods. Increase during heatwaves.' },
  { q: 'What soil does lilly pilly like?', a: 'Lilly pilly prefers well-drained soil rich in organic matter. It tolerates a range but struggles in waterlogged conditions. Improve clay with gypsum and compost.' },
  { q: 'How long does lilly pilly take to establish?', a: 'Expect 8–12 weeks for initial establishment with regular watering. Full establishment (strong root system) takes 6–12 months depending on conditions.' },
  { q: 'When should I plant lilly pilly?', a: 'Plant in autumn or spring in southern Australia for best results. Avoid planting in extreme heat or frost. Water well after planting.' },
  { q: 'Do lilly pilly need fertiliser?', a: 'Yes, apply a balanced slow-release fertiliser in spring and early autumn. Native plant fertilisers are suitable. Avoid over-fertilising, which promotes soft psyllid-prone growth.' },
  { q: 'Should I mulch lilly pilly?', a: 'Yes, apply 5–10cm of organic mulch around the base, keeping it away from the trunk. Mulch conserves moisture, suppresses weeds, and improves soil.' },
  { q: 'Can I grow lilly pilly in pots?', a: 'Yes, dwarf varieties are well-suited to containers. Use a large pot with drainage holes and quality potting mix. Water and fertilise more frequently than ground-planted specimens.' },
]
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', name: 'How to Grow Lilly Pilly', description: 'Step-by-step guide to planting and growing lilly pilly.', url: 'https://lillypillyguide.org/how-to-grow-lilly-pilly' },
    { '@type': 'HowTo', name: 'How to Grow Lilly Pilly', step: [
      { '@type': 'HowToStep', text: 'Choose a sunny to partly shaded position with well-drained soil.' },
      { '@type': 'HowToStep', text: 'Dig a hole twice as wide as the root ball and improve soil with compost.' },
      { '@type': 'HowToStep', text: 'Plant at the same depth as in the container and backfill.' },
      { '@type': 'HowToStep', text: 'Water deeply and apply 5–10cm of mulch around the base.' },
      { '@type': 'HowToStep', text: 'Water daily for 1–2 weeks, then reduce gradually as plants establish.' },
    ]},
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lillypillyguide.org/' }, { '@type': 'ListItem', position: 2, name: 'How to Grow Lilly Pilly', item: 'https://lillypillyguide.org/how-to-grow-lilly-pilly' }] },
    { '@type': 'FAQPage', mainEntity: customFaqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) },
  ],
}
export default function HowToGrowPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="flex-grow">
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 border-b border-green-200">
          <div className="section-container">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 mb-4 inline-block">← Back to Lilly Pilly Guide</Link>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How to Grow Lilly Pilly</h1>
            <p className="text-lg text-gray-700 mb-6 max-w-3xl">Step-by-step guide to planting and growing lilly pilly in Australian gardens — soil preparation, planting, establishment watering, fertilising, and ongoing care.</p>
            <div className="bg-white/80 rounded-lg p-4 max-w-3xl">
              <h3 className="font-semibold text-gray-900 mb-2">Quick take</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Plant in autumn/spring for best establishment</li>
                <li>• Water daily for first 1–2 weeks</li>
                <li>• AU scene: During heatwaves, prioritise deep watering early and check soil moisture before topping up</li>
                <li>• Improve drainage before planting</li>
                <li>• Mulch to retain moisture</li>
              </ul>
            </div>
          </div>
        </section>
        <Toc sections={tocSections} />
        <section className="section-container" id="quick-answer">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Answer: Plant Well, Water Regularly</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">For successful lilly pilly establishment, plant in well-drained soil improved with compost. Water daily for the first 1–2 weeks, then every 2–3 days for 6–10 weeks. Apply 5–10cm of mulch around the base. Fertilise in spring and autumn with a slow-release native fertiliser.</p>
            <p className="text-gray-700 leading-relaxed"><strong>What to do:</strong> Prepare soil before planting, establish a consistent watering routine, and monitor for pests during the vulnerable establishment period.</p>
          </div>
        </section>
        <section className="section-container" id="planting">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Planting Steps</h2>
          <div className="prose prose-gray max-w-3xl">
            <ol className="text-gray-700 space-y-3">
              <li><strong>1. Choose position:</strong> Full sun to part shade with well-drained soil. Allow space for mature size.</li>
              <li><strong>2. Prepare soil:</strong> Dig hole twice as wide as root ball. Mix compost into excavated soil. Improve drainage if needed.</li>
              <li><strong>3. Plant:</strong> Position at same depth as in container. Backfill with soil mix. Water deeply to settle.</li>
              <li><strong>4. Mulch:</strong> Apply 5–10cm organic mulch around base, keeping away from trunk.</li>
              <li><strong>5. Establish:</strong> Water daily for 1–2 weeks, then every 2–3 days for 6–10 weeks.</li>
            </ol>
          </div>
        </section>
        <AdPlaceholder slot="mid-content" />
        <section className="section-container" id="care">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Ongoing Care</h2>
          <div className="prose prose-gray max-w-3xl">
            <ul className="text-gray-700 space-y-2">
              <li><strong>Watering:</strong> 1–2 times per week after establishment. Increase during heatwaves. Check soil moisture before watering.</li>
              <li><strong>Fertilising:</strong> Spring and early autumn with slow-release native fertiliser. Follow product instructions.</li>
              <li><strong>Pruning:</strong> 2–3 times per year for hedges. Light, frequent trims are best.</li>
              <li><strong>Pest monitoring:</strong> Check new growth for psyllid bumps. Remove affected growth promptly.</li>
            </ul>
          </div>
        </section>
        <CareSpecs specs={[{ label: 'Watering', value: 'Daily initially', detail: 'Then 1–2 times per week' }, { label: 'Fertilising', value: 'Spring + autumn', detail: 'Slow-release native' }, { label: 'Mulch', value: '5–10cm', detail: 'Keep away from trunk' }, { label: 'Pruning', value: '2–3 times/year', detail: 'Light and frequent' }]} />
        <div id="faq"><FAQAccordion faqs={customFaqs} /></div>
        <AdPlaceholder slot="after-faq" />
        <RelatedGuidesGrid guides={[{ title: 'Lilly Pilly Watering Guide', slug: 'lilly-pilly-watering-guide', description: 'Detailed watering schedule.' }, { title: 'Lilly Pilly Hedge Spacing & Pruning', slug: 'lilly-pilly-hedge-spacing-pruning', description: 'Hedge planting guide.' }, { title: 'Best Lilly Pilly Varieties', slug: 'best-lilly-pilly-varieties', description: 'Choosing the right variety.' }, { title: 'Lilly Pilly Negatives & Problems', slug: 'lilly-pilly-negatives-problems', description: 'Avoiding common issues.' }, { title: 'Lilly Pilly Pests & Diseases', slug: 'lilly-pilly-pests-diseases', description: 'Pest monitoring guide.' }, { title: 'Are Lilly Pilly Roots Invasive?', slug: 'lilly-pilly-roots-invasive', description: 'Root system information.' }]} />
      </main>
      <Footer />
    </>
  )
}
export const metadata = { title: 'How to Grow Lilly Pilly | Planting & Care Guide', description: 'Step-by-step guide to planting and growing lilly pilly in Australia — soil preparation, watering, fertilising, and ongoing care.', alternates: { canonical: '/how-to-grow-lilly-pilly' }, }
