import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Toc from '@/components/Toc'
import DefinitionBox from '@/components/DefinitionBox'
import MiniSnapshotCards from '@/components/MiniSnapshotCards'
import CareSpecs from '@/components/CareSpecs'
import FAQAccordion from '@/components/FAQAccordion'
import AdPlaceholder from '@/components/AdPlaceholder'
import RelatedGuidesGrid from '@/components/RelatedGuidesGrid'

const tocSections = [
  { id: 'quick-answer', title: 'Quick Answer' },
  { id: 'root-system', title: 'Root System' },
  { id: 'safe-distances', title: 'Safe Planting Distances' },
  { id: 'comparison', title: 'Comparison to Other Hedges' },
  { id: 'faq', title: 'FAQ' },
]

const customFaqs = [
  {
    q: 'Are lilly pilly roots invasive?',
    a: 'Lilly pilly roots are generally not considered highly invasive compared to some other hedging plants. However, like most plants, they can affect paved surfaces if planted too close. Allow adequate space from structures.',
  },
  {
    q: 'How far from a house should I plant a lilly pilly?',
    a: 'Allow 1.5–2m minimum distance from house foundations. For large varieties, increase to 3m. This accounts for the plant\'s mature size and root spread.',
  },
  {
    q: 'Do lilly pilly roots damage pipes?',
    a: 'Damage is uncommon but possible with old or fragile pipes. Maintain 1–1.5m minimum distance from sewer and stormwater pipes. Consult a plumber if concerned about specific infrastructure.',
  },
  {
    q: 'Can I plant lilly pilly near a fence?',
    a: 'Yes, with spacing. Allow 0.5–1m from fences depending on variety size. Regular pruning prevents excessive weight on fence lines.',
  },
  {
    q: 'Do lilly pilly have invasive roots for pools?',
    a: 'Lilly pilly is not ideal near pools due to root activity and leaf/fruit drop. Allow 3–4m minimum from pool edges. Choose less messy alternatives for poolside planting.',
  },
  {
    q: 'How deep do lilly pilly roots go?',
    a: 'Most lilly pilly roots are in the top 30–60cm of soil, with some deeper anchors. They are not deep-rooted in the way some large trees are.',
  },
  {
    q: 'Do lilly pilly roots spread far?',
    a: 'Root spread typically extends to the drip line (outer edge of foliage). Dense hedging restricts spread compared to single specimens.',
  },
  {
    q: 'Can lilly pilly roots lift concrete?',
    a: 'Possible if planted very close. Allow 1–1.5m from concrete paths and driveways. Some varieties are more aggressive than others.',
  },
  {
    q: 'Are lilly pilly roots safe for retaining walls?',
    a: 'With proper distance. Plant 1–1.5m from retaining walls. Avoid planting directly on top of walls where root expansion can compromise structure.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'Are Lilly Pilly Roots Invasive?',
      description: 'Understanding lilly pilly root systems and safe planting distances.',
      url: 'https://lillypillyguide.org/lilly-pilly-roots-invasive',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lillypillyguide.org/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Are Lilly Pilly Roots Invasive?',
          item: 'https://lillypillyguide.org/lilly-pilly-roots-invasive',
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
  { icon: '🌱', label: 'Root type', value: 'Modest spread', tip: 'Not highly invasive' },
  { icon: '🏠', label: 'From house', value: '1.5–2m min', tip: '3m for large varieties' },
  { icon: '🚰', label: 'From pipes', value: '1–1.5m min', tip: 'More for old pipes' },
  { icon: '📏', label: 'Root depth', value: 'Top 30–60cm', tip: 'Mostly shallow' },
]

export default function LillyPillyRootsInvasivePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-br from-blue-50 to-cyan-100 border-b border-blue-200">
          <div className="section-container">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 mb-4 inline-block">
              ← Back to Lilly Pilly Guide
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Are Lilly Pilly Roots Invasive?
            </h1>
            <p className="text-lg text-gray-700 mb-6 max-w-3xl">
              Lilly pilly roots are generally not considered highly invasive compared to other
              hedging plants. However, they still require adequate space from structures, paths,
              and pipes. With proper planting distance, lilly pilly is a reasonable choice for
              most gardens.
            </p>

            <div className="bg-white/80 rounded-lg p-4 max-w-3xl">
              <h3 className="font-semibold text-gray-900 mb-2">Quick take</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Not highly invasive compared to alternatives</li>
                <li>• Allow 1.5–2m from foundations</li>
                <li>• AU scene: If you&apos;re on clay soil, focus on drainage and avoid &apos;wet feet&apos;—mulch helps, but drainage matters more</li>
                <li>• Keep 1–1.5m from pipes and paving</li>
                <li>• Root spread mostly within drip line</li>
              </ul>
            </div>
          </div>
        </section>

        <DefinitionBox
          otherNames={['Brush cherry', 'Riberry', 'Weeping lilly pilly']}
          bestUses={['Hedges and screens', 'Ornamental features', 'Native gardens']}
        />

        <MiniSnapshotCards cards={miniSnapshotCards} />
        <Toc sections={tocSections} />

        <section className="section-container" id="quick-answer">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Answer: Generally Safe With Space</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Lilly pilly is not at the aggressive end of the root-invasiveness spectrum. Compared
              to plants like weeping willows, bamboo, or some ficus species, lilly pilly roots are
              relatively modest in their spread and impact.
            </p>
            <p className="text-gray-700 leading-relaxed">
              <strong>What to do:</strong> Follow recommended planting distances from structures
              and infrastructure. Choose appropriate variety sizes for your space, and maintain
              regular pruning to control overall plant size.
            </p>
          </div>
        </section>

        <section className="section-container" id="root-system">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Root System Overview</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Lilly pilly develops a fibrous root system concentrated in the top 30–60cm of soil.
              Most feeding roots remain within the plant&apos;s drip line (the area under the outer
              edge of foliage). Some deeper anchor roots provide stability but are not typically
              problematic.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              In hedge situations, root spread is naturally restricted by neighbouring plants.
              Specimen plants have more room for lateral expansion but still don&apos;t match the
              invasiveness of many alternative hedging species.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>What to do:</strong> Improve soil at planting time to encourage healthy root
                development within the planting zone. This reduces incentive for roots to wander.
              </p>
            </div>
          </div>
        </section>

        <AdPlaceholder slot="mid-content" />

        <section className="section-container" id="safe-distances">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Safe Planting Distances</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Use these minimum distances as a guide. Increase spacing for large varieties or in
              heavy clay soils where root expansion may be more pronounced.
            </p>

            <div className="overflow-x-auto my-6">
              <table className="w-full border border-gray-200 rounded-lg text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Structure
                    </th>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Minimum Distance
                    </th>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Notes
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">House foundations</td>
                    <td className="px-4 py-3">1.5–2m</td>
                    <td className="px-4 py-3">3m for large varieties</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Sewer/stormwater pipes</td>
                    <td className="px-4 py-3">1–1.5m</td>
                    <td className="px-4 py-3">More for old or fragile pipes</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Concrete paths/driveways</td>
                    <td className="px-4 py-3">1–1.5m</td>
                    <td className="px-4 py-3">Watch for lifting</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Fences</td>
                    <td className="px-4 py-3">0.5–1m</td>
                    <td className="px-4 py-3">Prune to reduce weight</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Retaining walls</td>
                    <td className="px-4 py-3">1–1.5m</td>
                    <td className="px-4 py-3">Avoid on top of walls</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Pool edges</td>
                    <td className="px-4 py-3">3–4m</td>
                    <td className="px-4 py-3">Also consider leaf/fruit drop</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>What to do:</strong> If in doubt, allow more space. For specific concerns
                about infrastructure, consult relevant tradespeople (plumbers, engineers) for
                professional advice.
              </p>
            </div>
          </div>
        </section>

        <section className="section-container" id="comparison">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Comparison to Other Hedging Plants</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Compared to common Australian hedging alternatives, lilly pilly sits in the
              moderate-to-low range for root invasiveness:
            </p>

            <div className="overflow-x-auto my-6">
              <table className="w-full border border-gray-200 rounded-lg text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Plant
                    </th>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Root Invasiveness
                    </th>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Notes
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Lilly pilly</td>
                    <td className="px-4 py-3 text-green-700 font-medium">Low to moderate</td>
                    <td className="px-4 py-3">Generally safe with spacing</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Murraya</td>
                    <td className="px-4 py-3 text-green-700 font-medium">Low</td>
                    <td className="px-4 py-3">Compact root system</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Buxus</td>
                    <td className="px-4 py-3 text-green-700 font-medium">Very low</td>
                    <td className="px-4 py-3">Shallow and contained</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Photinia</td>
                    <td className="px-4 py-3 text-amber-700 font-medium">Moderate</td>
                    <td className="px-4 py-3">Similar to lilly pilly</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Bamboo</td>
                    <td className="px-4 py-3 text-red-700 font-medium">High</td>
                    <td className="px-4 py-3">Running types very invasive</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Weeping willow</td>
                    <td className="px-4 py-3 text-red-700 font-medium">Very high</td>
                    <td className="px-4 py-3">Aggressive water-seeking roots</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>What to do:</strong> If minimal root impact is essential, consider lower-risk
                options like murraya or buxus. However, lilly pilly remains a reasonable choice for
                most situations with proper spacing.
              </p>
            </div>
          </div>
        </section>

        <CareSpecs
          specs={[
            { label: 'Root depth', value: '30–60cm', detail: 'Most roots in top soil layers' },
            { label: 'Root spread', value: 'To drip line', detail: 'Contained by hedging' },
            { label: 'Invasiveness', value: 'Low–moderate', detail: 'Not highly aggressive' },
            { label: 'From foundations', value: '1.5–2m min', detail: '3m for large varieties' },
          ]}
        />

        <div id="faq">
          <FAQAccordion faqs={customFaqs} />
        </div>

        <AdPlaceholder slot="after-faq" />

        <RelatedGuidesGrid
          guides={[
            { title: 'Lilly Pilly Negatives & Problems', slug: 'lilly-pilly-negatives-problems', description: 'Other potential issues to consider.' },
            { title: 'Best Lilly Pilly Varieties', slug: 'best-lilly-pilly-varieties', description: 'Choosing the right size for your space.' },
            { title: 'Hedge Spacing & Pruning', slug: 'lilly-pilly-hedge-spacing-pruning', description: 'Planning for healthy hedges.' },
            { title: 'How to Grow Lilly Pilly', slug: 'how-to-grow-lilly-pilly', description: 'Planting and establishment guide.' },
            { title: 'Lilly Pilly Watering Guide', slug: 'lilly-pilly-watering-guide', description: 'Managing soil moisture for root health.' },
            { title: 'Can You Eat Lilly Pilly Fruit?', slug: 'can-you-eat-lilly-pilly-fruit', description: 'Understanding fruit drop considerations.' },
          ]}
        />
      </main>

      <Footer />
    </>
  )
}

export const metadata = {
  title: 'Are Lilly Pilly Roots Invasive? | Root Systems & Safe Distances',
  description: 'Understanding lilly pilly root systems, safe planting distances from structures and pipes, and comparisons to other hedging plants.',
  alternates: { canonical: '/lilly-pilly-roots-invasive' },
}
