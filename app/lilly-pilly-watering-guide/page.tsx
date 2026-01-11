import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Toc from '@/components/Toc'
import CareSpecs from '@/components/CareSpecs'
import FAQAccordion from '@/components/FAQAccordion'
import AdPlaceholder from '@/components/AdPlaceholder'
import RelatedGuidesGrid from '@/components/RelatedGuidesGrid'

const tocSections = [{ id: 'quick-answer', title: 'Quick Answer' }, { id: 'establishment', title: 'Establishment Phase' }, { id: 'ongoing', title: 'Ongoing Care' }, { id: 'heatwaves', title: 'Heatwaves & Drought' }, { id: 'signs', title: 'Watering Signs' }, { id: 'faq', title: 'FAQ' }]
const customFaqs = [
  { q: 'How often should I water lilly pilly?', a: 'During establishment (first 8–12 weeks), water daily for 1–2 weeks, then every 2–3 days. After establishment, water 1–2 times per week in dry periods. Increase during heatwaves.' },
  { q: 'How much water does lilly pilly need?', a: 'Water deeply to saturate the root zone. For new plants, 10–20L per watering is typical. For established plants, 20–40L depending on size. Water should penetrate to 30–60cm depth.' },
  { q: 'Can you overwater lilly pilly?', a: 'Yes, overwatering causes root rot and {" "}wet feet.{" "} Signs include yellowing leaves, leaf drop, and soggy soil. Ensure good drainage and allow soil to partially dry between waterings.' },
  { q: 'Do lilly pilly need lots of water?', a: 'Lilly pilly needs regular water during establishment and in hot, dry weather. Once established, it has moderate drought tolerance but performs best with consistent moisture.' },
  { q: 'How do you water lilly pilly during heatwaves?', a: 'Increase watering frequency during heatwaves. Water deeply early in the morning. Check soil moisture before watering. Mulch helps retain moisture. Check your local council / local water restrictions.' },
  { q: 'Should I water lilly pilly in winter?', a: 'Reduce watering in winter when growth slows. In most Australian climates, natural rainfall is often sufficient. Water only if soil is dry and plants show stress.' },
  { q: 'Do lilly pilly need more water in summer?', a: 'Yes, summer heat increases water needs. Increase frequency during hot, dry spells. Monitor for leaf droop and check soil moisture regularly.' },
  { q: 'What are the signs of underwatering lilly pilly?', a: 'Signs include wilting, leaf curl, browning leaf edges, and leaf drop. Severe underwatering causes branch dieback. Check soil moisture 5–10cm down.' },
]
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', name: 'Lilly Pilly Watering Guide', description: 'How much and how often to water lilly pilly.', url: 'https://lillypillyguide.org/lilly-pilly-watering-guide' },
    { '@type': 'HowTo', name: 'How to Water Lilly Pilly', step: [{ '@type': 'HowToStep', text: 'Check soil moisture before watering by testing 5–10cm down.' }, { '@type': 'HowToStep', text: 'Water deeply at the base, avoiding wet foliage.' }, { '@type': 'HowToStep', text: 'Establishment: daily for 1–2 weeks, then every 2–3 days.' }, { '@type': 'HowToStep', text: 'Ongoing: 1–2 times per week, more in heatwaves.' }, { '@type': 'HowToStep', text: 'Adjust based on rainfall and soil conditions.' }] },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lillypillyguide.org/' }, { '@type': 'ListItem', position: 2, name: 'Lilly Pilly Watering Guide', item: 'https://lillypillyguide.org/lilly-pilly-watering-guide' }] },
    { '@type': 'FAQPage', mainEntity: customFaqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) },
  ],
}
export default function WateringGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="flex-grow">
        <section className="bg-gradient-to-br from-blue-50 to-cyan-100 border-b border-blue-200">
          <div className="section-container">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 mb-4 inline-block">← Back to Lilly Pilly Guide</Link>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Lilly Pilly Watering Guide</h1>
            <p className="text-lg text-gray-700 mb-6 max-w-3xl">How much and how often to water lilly pilly for healthy growth — establishment schedule, ongoing care, heatwave tips, and water restriction advice for Australian gardens.</p>
            <div className="bg-white/80 rounded-lg p-4 max-w-3xl">
              <h3 className="font-semibold text-gray-900 mb-2">Quick take</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Establishment: Daily initially, then every 2–3 days</li>
                <li>• Ongoing: 1–2 times per week</li>
                <li>• AU scene: During heatwaves, prioritise deep watering early and check soil moisture before topping up</li>
                <li>• Deep watering is better than frequent light watering</li>
                <li>• Check local water restrictions</li>
              </ul>
            </div>
          </div>
        </section>
        <Toc sections={tocSections} />
        <section className="section-container" id="quick-answer">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Answer: Establish Consistently, Then Adjust</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">For new lilly pilly, water daily for the first 1–2 weeks, then every 2–3 days for 6–10 weeks to establish. After establishment, water 1–2 times per week in dry periods. Increase frequency during heatwaves and decrease during rainy periods. Always check soil moisture before watering.</p>
            <p className="text-gray-700 leading-relaxed"><strong>What to do:</strong> Water deeply at the base to saturate the root zone. Mulch to retain moisture. Monitor soil moisture 5–10cm down rather than relying on surface appearance.</p>
          </div>
        </section>
        <section className="section-container" id="establishment">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Establishment Phase (First 8–12 Weeks)</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">Proper establishment watering is critical for long-term lilly pilly health. The first 8–12 weeks are when roots develop and establish in the surrounding soil.</p>
            <ul className="text-gray-700 space-y-2">
              <li><strong>Week 1–2:</strong> Water daily to keep soil consistently moist but not waterlogged.</li>
              <li><strong>Week 3–10:</strong> Reduce to every 2–3 days, allowing slight drying between waterings.</li>
              <li><strong>Volume:</strong> 10–20L per plant per watering, depending on size.</li>
              <li><strong>Timing:</strong> Early morning is best to reduce evaporation.</li>
            </ul>
          </div>
        </section>
        <AdPlaceholder slot="mid-content" />
        <section className="section-container" id="ongoing">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Ongoing Care (After Establishment)</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">Once established, lilly pilly has moderate drought tolerance but performs best with regular watering during dry periods.</p>
            <ul className="text-gray-700 space-y-2">
              <li><strong>Dry weather:</strong> 1–2 times per week, deep watering.</li>
              <li><strong>Rainy periods:</strong> Reduce or skip watering if soil remains moist.</li>
              <li><strong>Volume:</strong> 20–40L for established plants, depending on size.</li>
            </ul>
          </div>
        </section>
        <CareSpecs specs={[{ label: 'Establishment', value: 'Daily → Every 2–3 days', detail: 'First 8–12 weeks' }, { label: 'Ongoing', value: '1–2 times/week', detail: 'More in hot weather' }, { label: 'Heatwaves', value: 'Increase frequency', detail: 'Water early morning' }, { label: 'Test depth', value: '5–10cm down', detail: 'Check soil moisture' }]} />
        <div id="faq"><FAQAccordion faqs={customFaqs} /></div>
        <AdPlaceholder slot="after-faq" />
        <RelatedGuidesGrid guides={[{ title: 'How to Grow Lilly Pilly', slug: 'how-to-grow-lilly-pilly', description: 'Complete planting guide.' }, { title: 'Lilly Pilly Negatives & Problems', slug: 'lilly-pilly-negatives-problems', description: 'Overwatering issues.' }, { title: 'Lilly Pilly Pests & Diseases', slug: 'lilly-pilly-pests-diseases', description: 'Stress-related problems.' }, { title: 'Lilly Pilly Hedge Spacing & Pruning', slug: 'lilly-pilly-hedge-spacing-pruning', description: 'Watering for hedges.' }, { title: 'Best Lilly Pilly Varieties', slug: 'best-lilly-pilly-varieties', description: 'Water needs by variety.' }, { title: 'Are Lilly Pilly Roots Invasive?', slug: 'lilly-pilly-roots-invasive', description: 'Root zone watering.' }]} />
      </main>
      <Footer />
    </>
  )
}
export const metadata = { title: 'Lilly Pilly Watering Guide | How Much & How Often', description: 'How much and how often to water lilly pilly — establishment, ongoing care, heatwave tips, and water restriction advice for Australian gardens.', alternates: { canonical: '/lilly-pilly-watering-guide' }, }
