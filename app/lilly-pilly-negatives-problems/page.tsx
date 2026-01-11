import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Toc from '@/components/Toc'
import DefinitionBox from '@/components/DefinitionBox'
import MiniSnapshotCards from '@/components/MiniSnapshotCards'
import TroubleshootingCardsExpanded from '@/components/TroubleshootingCardsExpanded'
import ContrastImages from '@/components/ContrastImages'
import CareSpecs from '@/components/CareSpecs'
import FAQAccordion from '@/components/FAQAccordion'
import AdPlaceholder from '@/components/AdPlaceholder'
import RelatedGuidesGrid from '@/components/RelatedGuidesGrid'

const tocSections = [
  { id: 'quick-answer', title: 'Quick Answer' },
  { id: 'common-issues', title: 'Common Problems' },
  { id: 'psyllid', title: 'Psyllid Issues' },
  { id: 'myrtle-rust', title: 'Myrtle Rust' },
  { id: 'maintenance', title: 'Maintenance Demands' },
  { id: 'comparisons', title: 'Comparison Table' },
  { id: 'faq', title: 'FAQ' },
]

const customFaqs = [
  {
    q: 'What are the main problems with lilly pilly?',
    a: 'The main issues are susceptibility to psyllid (leaf pimples), myrtle rust fungal disease, root rot in poorly drained soils, fruit drop staining paths, and the need for regular pruning to maintain hedges.',
  },
  {
    q: 'Are lilly pilly high maintenance?',
    a: 'Lilly pilly hedges require moderate maintenance. Expect pruning 2–3 times per year for formal hedges. They also need monitoring for psyllid and myrtle rust. Informal screens require less maintenance.',
  },
  {
    q: 'Do lilly pilly roots damage pipes?',
    a: 'Lilly pilly roots are not considered highly invasive compared to some other hedging plants. However, allow 1–1.5m minimum distance from foundations, paths, and drains to avoid issues.',
  },
  {
    q: 'Does lilly pilly fruit stain?',
    a: 'Yes, fallen lilly pilly fruit can stain paving and concrete. The magenta to purple berries contain pigment that may leave marks. Regular harvesting and placement of tarps can help manage this.',
  },
  {
    q: 'Is lilly pilly messy?',
    a: 'Lilly pilly can be messy due to fruit drop, especially in autumn. Some varieties also drop leaves during stress. Consider placement over paving and plan for regular cleanup.',
  },
  {
    q: 'What kills lilly pilly?',
    a: 'Common causes of death include waterlogging (root rot), severe psyllid infestations weakening the plant, myrtle rust in young plants, and extreme drought without supplemental watering.',
  },
  {
    q: 'Are lilly pilly drought tolerant?',
    a: 'Once established, lilly pilly have moderate drought tolerance. However, they perform best with regular watering, especially during heatwaves and establishment. Prolonged drought can cause leaf drop and stress.',
  },
  {
    q: 'Why do lilly pilly leaves go yellow?',
    a: 'Yellow leaves can indicate nutrient deficiency (often nitrogen or iron), overwatering/poor drainage, or heat stress. Check soil moisture, improve drainage if needed, and apply a balanced fertiliser.',
  },
  {
    q: 'What are the signs of psyllid on lilly pilly?',
    a: 'Psyllid causes distinctive bubbly bumps or pimples on new leaves, leaf curling, and distorted growth. The bumps are most visible on the underside of leaves. Infestations are most active in spring and summer.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'Lilly Pilly Negatives & Problems',
      description: 'Understanding the drawbacks of lilly pilly plants — pests, diseases, maintenance needs, and potential issues.',
      url: 'https://lillypillyguide.org/lilly-pilly-negatives-problems',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lillypillyguide.org/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Lilly Pilly Negatives & Problems',
          item: 'https://lillypillyguide.org/lilly-pilly-negatives-problems',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: customFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
  ],
}

const miniSnapshotCards = [
  { icon: '⚠️', label: 'Psyllid prone', value: 'Susceptible', tip: 'Monitor new growth in spring' },
  { icon: '🍄', label: 'Disease risk', value: 'Myrtle rust', tip: 'Avoid overhead watering' },
  { icon: '✂️', label: 'Pruning', value: '2–3 times/year', tip: 'More for formal hedges' },
  { icon: '🫐', label: 'Fruit drop', value: 'Can stain', tip: 'Place away from paving' },
]

export default function LillyPillyNegativesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-br from-amber-50 to-orange-100 border-b border-amber-200">
          <div className="section-container">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 mb-4 inline-block">
              ← Back to Lilly Pilly Guide
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Lilly Pilly Negatives & Problems
            </h1>
            <p className="text-lg text-gray-700 mb-6 max-w-3xl">
              Before planting lilly pilly, understand the potential drawbacks: susceptibility to
              psyllid and myrtle rust, regular pruning needs for hedges, fruit staining issues, and
              drainage requirements. These issues are manageable with the right approach.
            </p>

            <div className="bg-white/80 rounded-lg p-4 max-w-3xl">
              <h3 className="font-semibold text-gray-900 mb-2">Quick take</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Psyllid causes leaf pimples; requires monitoring</li>
                <li>• Myrtle rust is a fungal risk in warm, humid conditions</li>
                <li>• AU scene: In coastal gardens, protect lilly pilly from strong wind and salt spray with a sheltered position and regular mulch</li>
                <li>• Hedges need pruning 2–3 times per year</li>
                <li>• Fruit drop can stain paths; placement matters</li>
              </ul>
            </div>
          </div>
        </section>

        <DefinitionBox
          otherNames={['Brush cherry', 'Riberry', 'Weeping lilly pilly']}
          bestUses={['Hedges and screens', 'Ornamental features', 'Native gardens', 'Coastal gardens (with protection)']}
        />

        <MiniSnapshotCards cards={miniSnapshotCards} />
        <Toc sections={tocSections} />

        <section className="section-container" id="quick-answer">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Answer: Manageable Issues</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Lilly pilly has well-known downsides: psyllid insects cause unsightly leaf pimples,
              myrtle rust can affect new growth, and hedges demand regular pruning. Fruit drop may
              stain paving, and poor drainage leads to root problems.
            </p>
            <p className="text-gray-700 leading-relaxed">
              <strong>What to do:</strong> Choose psyllid-resistant varieties where available,
              improve drainage before planting, place away from high-traffic paving, and commit to a
              regular maintenance schedule.
            </p>
          </div>
        </section>

        <section className="section-container">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Common Issues Overview</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              The most frequently reported problems with lilly pilly relate to pests, diseases, and
              maintenance demands. Understanding these before planting helps avoid disappointment.
            </p>
            <ul className="text-gray-700 space-y-2 mb-4">
              <li>
                <strong>Psyllid:</strong> Small sap-sucking insects causing bubbly leaf pimples,
                most active in spring–summer.
              </li>
              <li>
                <strong>Myrtle rust:</strong> Fungal disease showing yellow-orange pustules,
                affecting new growth in humid conditions.
              </li>
              <li>
                <strong>Root rot:</strong> Poorly drained soils cause {'"'}wet feet{'"'} and can
                kill plants.
              </li>
              <li>
                <strong>Maintenance:</strong> Fast growth means frequent pruning for formal hedges.
              </li>
              <li>
                <strong>Staining:</strong> Fallen fruit can discolour paving and concrete.
              </li>
            </ul>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>What to do:</strong> Assess your site conditions (drainage, wind exposure,
                paving proximity) before choosing lilly pilly. Consider alternatives for
                high-maintenance situations.
              </p>
            </div>
          </div>
        </section>

        <section className="section-container" id="psyllid">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Psyllid Problems</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Also called {'"'}pimple psyllid,{'"'}{' '}
              <a href="/glossary/psyllid" className="text-primary-600 hover:underline">
                these insects
              </a>{' '}
              are the most common lilly pilly complaint. They cause distinctive bubbly bumps on
              new growth, distorting leaves and stunting development.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Psyllid activity peaks in spring and summer when new growth is abundant. Heavy
              infestations stress plants and reduce aesthetic appeal.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>What to do:</strong> Monitor new growth regularly. Promptly remove and
                dispose of affected foliage. Encourage beneficial insects. Avoid over-fertilising,
                which promotes soft psyllid-prone growth.
              </p>
            </div>
          </div>
        </section>

        <AdPlaceholder slot="mid-content" />

        <section className="section-container" id="myrtle-rust">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Myrtle Rust</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              <a href="/glossary/myrtle-rust" className="text-primary-600 hover:underline">
                Myrtle rust
              </a>{' '}
              is a fungal disease affecting Myrtaceae family plants, including lilly pilly. It shows
              as yellow-orange pustules on new growth, leaves, and young stems.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The disease spreads in warm, humid conditions and can cause defoliation and dieback in
              severe cases. Young plants are most vulnerable.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>What to do:</strong> Avoid overhead watering. Improve airflow around
                plants. Remove and dispose of affected material (don&apos;t compost). Check local
                reporting requirements — myrtle rust is notifiable in some areas.
              </p>
            </div>
          </div>
        </section>

        <section className="section-container" id="maintenance">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Maintenance Demands</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Fast growth is both an advantage and a drawback. While lilly pilly provides quick
              screening, it requires regular pruning to maintain shape and density.
            </p>
            <ul className="text-gray-700 space-y-2 mb-4">
              <li>
                <strong>Formal hedges:</strong> Prune 2–3 times per year for neat appearance.
              </li>
              <li>
                <strong>Informal screens:</strong> Annual pruning may suffice for shape control.
              </li>
              <li>
                <strong>Establishment:</strong> Regular watering for first 8–12 weeks is critical.
              </li>
              <li>
                <strong>Fertilising:</strong> Spring and autumn applications support growth and
                resilience.
              </li>
            </ul>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>What to do:</strong> Be realistic about maintenance time. If low upkeep is
                essential, consider slower-growing alternatives or informal pruning styles.
              </p>
            </div>
          </div>
        </section>

        <CareSpecs
          specs={[
            { label: 'Light', value: 'Full sun to part shade', detail: 'More sun = denser growth but more water stress' },
            { label: 'Soil', value: 'Well-drained preferred', detail: 'Clay soils need amendment; avoid wet feet' },
            { label: 'Water', value: 'Regular in establishment', detail: 'Drought sensitive when young; moderate tolerance once established' },
            { label: 'Growth', value: '30–100cm/year', detail: 'Faster growth = more pruning' },
            { label: 'Size', value: 'Variable', detail: 'Check variety tag; dwarf forms available' },
            { label: 'Pruning', value: '2–3 times/year (hedges)', detail: 'Light and frequent is best' },
            { label: 'Hedge use', value: 'Excellent', detail: 'One of Australia\'s most popular hedging plants' },
          ]}
        />

        <ContrastImages
          items={[
            {
              healthy: 'Smooth, glossy leaves with even green colour. New growth is bronze/red turning green.',
              issue: 'Bubbly bumps (psyllid) on new leaves, or yellow-orange pustules (myrtle rust). Distorted, curled foliage.',
              label: 'Leaf Health',
            },
            {
              healthy: 'White roots, firm to touch. Soil is moist but draining freely.',
              issue: 'Brown, mushy roots with rot smell. Soil is waterlogged or stagnant.',
              label: 'Root Health (if visible)',
            },
          ]}
        />

        <div id="faq">
          <FAQAccordion faqs={customFaqs} />
        </div>

        <AdPlaceholder slot="after-faq" />

        <RelatedGuidesGrid
          guides={[
            { title: 'Lilly Pilly Pests & Diseases', slug: 'lilly-pilly-pests-diseases', description: 'Detailed identification and management guide.' },
            { title: 'Are Lilly Pilly Roots Invasive?', slug: 'lilly-pilly-roots-invasive', description: 'Understanding root systems and safe planting distances.' },
            { title: 'Best Lilly Pilly Varieties', slug: 'best-lilly-pilly-varieties', description: 'Choosing psyllid-resistant and lower-maintenance options.' },
            { title: 'Hedge Spacing & Pruning', slug: 'lilly-pilly-hedge-spacing-pruning', description: 'Maintenance planning for formal hedges.' },
            { title: 'How to Grow Lilly Pilly', slug: 'how-to-grow-lilly-pilly', description: 'Planting guide to avoid common establishment issues.' },
            { title: 'Lilly Pilly Watering Guide', slug: 'lilly-pilly-watering-guide', description: 'Avoiding overwatering and drought stress.' },
          ]}
        />
      </main>

      <Footer />
    </>
  )
}

export const metadata = {
  title: 'Lilly Pilly Negatives & Problems | Drawbacks to Consider',
  description: 'Understanding lilly pilly problems — psyllid, myrtle rust, maintenance needs, fruit staining, and drainage issues for Australian gardens.',
  alternates: { canonical: '/lilly-pilly-negatives-problems' },
}
