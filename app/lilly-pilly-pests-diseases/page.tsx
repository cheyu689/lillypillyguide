import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Toc from '@/components/Toc'
import TroubleshootingCardsExpanded from '@/components/TroubleshootingCardsExpanded'
import ContrastImages from '@/components/ContrastImages'
import FAQAccordion from '@/components/FAQAccordion'
import AdPlaceholder from '@/components/AdPlaceholder'
import RelatedGuidesGrid from '@/components/RelatedGuidesGrid'

const tocSections = [{ id: 'quick-answer', title: 'Quick Answer' }, { id: 'psyllid', title: 'Psyllid' }, { id: 'myrtle-rust', title: 'Myrtle Rust' }, { id: 'other-issues', title: 'Other Problems' }, { id: 'prevention', title: 'Prevention' }, { id: 'faq', title: 'FAQ' }]
const customFaqs = [
  { q: 'What is psyllid on lilly pilly?', a: 'Psyllid (also called pimple psyllid) is a small sap-sucking insect that causes distinctive bubbly bumps on new lilly pilly leaves. Most active in spring–summer.' },
  { q: 'How do you treat psyllid on lilly pilly?', a: 'Remove and dispose of affected growth. Encourage beneficial insects. For severe infestations, consider horticultural oil or appropriate pest control, following label instructions.' },
  { q: 'What does myrtle rust look like?', a: 'Myrtle rust shows as yellow-orange pustules on new growth, leaves, and young stems. It can cause leaf distortion and defoliation in severe cases.' },
  { q: 'How do you treat myrtle rust?', a: 'Remove and dispose of affected material (don\'t compost). Avoid overhead watering. Improve airflow. Check local reporting requirements — myrtle rust is notifiable in some areas.' },
  { q: 'What causes yellow leaves on lilly pilly?', a: 'Common causes include nutrient deficiency (nitrogen/iron), overwatering/poor drainage, or heat stress. Check soil moisture and consider a fertiliser application.' },
  { q: 'Do lilly pilly get scale insects?', a: 'Yes, scale can affect lilly pilly. These small sap-sucking insects appear as bumps on stems and leaves. Treat with horticultural oil or appropriate insecticide, following label instructions.' },
  { q: 'What is sooty mould on lilly pilly?', a: 'Sooty mould is a black fungal growth that occurs on honeydew secreted by sap-sucking pests like scale or psyllid. Control the underlying pest to prevent sooty mould.' },
  { q: 'Why are my lilly pilly leaves curling?', a: 'Leaf curl can be caused by psyllid infestation, water stress, or sometimes disease. Inspect the underside of leaves for insects and check soil moisture.' },
]
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', name: 'Lilly Pilly Pests & Diseases', description: 'Identify and treat common lilly pilly problems.', url: 'https://lillypillyguide.org/lilly-pilly-pests-diseases' },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lillypillyguide.org/' }, { '@type': 'ListItem', position: 2, name: 'Lilly Pilly Pests & Diseases', item: 'https://lillypillyguide.org/lilly-pilly-pests-diseases' }] },
    { '@type': 'FAQPage', mainEntity: customFaqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) },
  ],
}
export default function PestsDiseasesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="flex-grow">
        <section className="bg-gradient-to-br from-red-50 to-orange-100 border-b border-red-200">
          <div className="section-container">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 mb-4 inline-block">← Back to Lilly Pilly Guide</Link>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Lilly Pilly Pests & Diseases</h1>
            <p className="text-lg text-gray-700 mb-6 max-w-3xl">Identify and treat common lilly pilly problems — psyllid, myrtle rust, scale, sooty mould, and more — with Australian-relevant advice for home gardeners.</p>
            <div className="bg-white/80 rounded-lg p-4 max-w-3xl">
              <h3 className="font-semibold text-gray-900 mb-2">Quick take</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Psyllid causes bubbly leaf pimples</li>
                <li>• Myrtle rust shows yellow-orange pustules</li>
                <li>• AU scene: In coastal gardens, protect lilly pilly from strong wind and salt spray with a sheltered position and regular mulch</li>
                <li>• Scale and sooty mould can occur</li>
                <li>• Prevention is easier than cure</li>
              </ul>
            </div>
          </div>
        </section>
        <Toc sections={tocSections} />
        <section className="section-container" id="quick-answer">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Answer: Monitor and Act Early</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">The most common lilly pilly problems are psyllid (leaf pimples) and myrtle rust (yellow-orange pustules). Both are most active in warm, humid conditions. Early detection and prompt action — removing affected growth and improving airflow — are key to management.</p>
            <p className="text-gray-700 leading-relaxed"><strong>What to do:</strong> Regularly inspect new growth during spring and summer. Remove and dispose of affected material immediately. Avoid over-fertilising and overhead watering to prevent problems.</p>
          </div>
        </section>
        <TroubleshootingCardsExpanded problems={[{ title: 'Psyllid (Pimple Psyllid)', causes: ['Small insect infestation on new leaves', 'Most active in spring–summer', 'Causes bubbly bumps and distortion'], fixSteps: ['Remove and dispose of affected growth', 'Encourage beneficial insects (ladybirds, lacewings)', 'For severe cases: horticultural oil or pest control, following label instructions'], escalateWhen: ['More than 30% of new growth affected', 'Plant health visibly declining'] }]} pageContext="pests-diseases" />
        <AdPlaceholder slot="mid-content" />
        <section className="section-container" id="myrtle-rust">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Myrtle Rust</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4"><a href="/glossary/myrtle-rust" className="text-primary-600 hover:underline">Myrtle rust</a> is a fungal disease showing as yellow-orange pustules on new growth. It spreads in warm, humid conditions and can cause defoliation.</p>
            <ul className="text-gray-700 space-y-2"><li><strong>Signs:</strong> Yellow-orange pustules on leaves, stems, and fruit</li><li><strong>Conditions:</strong> Warm, humid weather</li><li><strong>Prevention:</strong> Avoid overhead watering, improve airflow</li></ul>
          </div>
        </section>
        <ContrastImages items={[{ healthy: 'Smooth, glossy leaves with even green colour', issue: 'Bubbly bumps (psyllid) or yellow-orange pustules (myrtle rust)', label: 'Leaf Health' }]} />
        <div id="faq"><FAQAccordion faqs={customFaqs} /></div>
        <AdPlaceholder slot="after-faq" />
        <RelatedGuidesGrid guides={[{ title: 'Lilly Pilly Negatives & Problems', slug: 'lilly-pilly-negatives-problems', description: 'Understanding common issues.' }, { title: 'How to Grow Lilly Pilly', slug: 'how-to-grow-lilly-pilly', description: 'Prevention through good care.' }, { title: 'Lilly Pilly Psyllid Treatment (Australia)', slug: 'lilly-pilly-psyllid-treatment-australia', description: 'AU-specific psyllid guide.' }, { title: 'Lilly Pilly Myrtle Rust (Australia)', slug: 'lilly-pilly-myrtle-rust-australia', description: 'AU-specific myrtle rust guide.' }, { title: 'Lilly Pilly Watering Guide', slug: 'lilly-pilly-watering-guide', description: 'Avoiding stress-related problems.' }, { title: 'Best Lilly Pilly Varieties', slug: 'best-lilly-pilly-varieties', description: 'Choosing resistant varieties.' }]} />
      </main>
      <Footer />
    </>
  )
}
export const metadata = { title: 'Lilly Pilly Pests & Diseases | Identification & Treatment', description: 'Identify and treat common lilly pilly problems — psyllid, myrtle rust, scale, sooty mould — with Australian-relevant advice.', alternates: { canonical: '/lilly-pilly-pests-diseases' }, }
