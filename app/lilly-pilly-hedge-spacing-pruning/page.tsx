import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Toc from '@/components/Toc'
import DefinitionBox from '@/components/DefinitionBox'
import MiniSnapshotCards from '@/components/MiniSnapshotCards'
import BeforeAfterGuidance from '@/components/BeforeAfterGuidance'
import CareSpecs from '@/components/CareSpecs'
import FAQAccordion from '@/components/FAQAccordion'
import AdPlaceholder from '@/components/AdPlaceholder'
import RelatedGuidesGrid from '@/components/RelatedGuidesGrid'

const tocSections = [
  { id: 'quick-answer', title: 'Quick Answer' },
  { id: 'spacing-guide', title: 'Spacing Guide' },
  { id: 'pruning-basics', title: 'Pruning Basics' },
  { id: 'seasonal-calendar', title: 'Seasonal Calendar' },
  { id: 'common-mistakes', title: 'Common Mistakes' },
  { id: 'faq', title: 'FAQ' },
]

const customFaqs = [
  {
    q: 'How far apart should I plant a lilly pilly hedge?',
    a: 'Spacing depends on your target hedge height. Low hedges (under 1m): 0.5–0.8m apart. Medium hedges (1–2m): 0.8–1.2m. Tall hedges (2–4m): 1–1.5m. Screens (4m+): 1.5–2m. Check your variety\'s mature width.',
  },
  {
    q: 'How often should I prune lilly pilly?',
    a: 'For hedges, prune lightly 2–3 times per year. The main prune is after flowering in spring. Light, frequent trims are better than infrequent heavy cuts. Avoid heavy pruning in late autumn in frost-prone areas.',
  },
  {
    q: 'What is the best time to prune lilly pilly?',
    a: 'The best time is spring after flowering, usually September to November in southern Australia. This encourages dense new growth. Avoid heavy pruning in late autumn when frost risk approaches.',
  },
  {
    q: 'Can I hard prune lilly pilly?',
    a: 'Yes, lilly pilly responds well to hard pruning if needed. However, avoid cutting back to bare wood — leave some foliage. Time hard pruning for spring rather than autumn. Recovery takes 1–2 growing seasons.',
  },
  {
    q: 'How do I thicken a lilly pilly hedge?',
    a: 'Regular light pruning encourages side branching. Trim the sides and top lightly 2–3 times per year. Ensure adequate sun, water, and fertiliser to support new growth. Avoid shearing at the same angle repeatedly.',
  },
  {
    q: 'Should I prune the top or sides first?',
    a: 'Start with the sides to encourage width, then trim the top to the desired height. Working from bottom to top ensures better access and visibility. Keep the hedge slightly wider at the base for light penetration.',
  },
  {
    q: 'How fast does a lilly pilly hedge fill in?',
    a: 'With proper spacing and care, expect a lilly pilly hedge to fill in 1–3 years. Closer spacing fills faster (1–2 years), wider spacing takes longer (2–3 years). Regular pruning speeds density by encouraging branching.',
  },
  {
    q: 'Can I shape lilly pilly into topiary?',
    a: 'Yes, lilly pilly is well-suited to topiary due to its dense foliage and responsive growth. Start shaping when plants are young. Maintain with frequent light trims. Simple shapes are easier to maintain than complex ones.',
  },
  {
    q: 'What tools do I need to prune lilly pilly?',
    a: 'For small hedges: handheld hedge shears or secateurs. For larger hedges: powered hedge trimmers. Keep tools sharp for clean cuts. Disinfect tools between plants to prevent disease spread.',
  },
  {
    q: 'Should I remove flowers from lilly pilly hedge?',
    a: 'Optional. Flowers are attractive and produce berries, but they can temporarily affect the hedge\'s formal appearance. Remove if you want a strictly manicured look, or leave for wildlife interest and fruit.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'Lilly Pilly Hedge Spacing & Pruning Guide',
      description: 'Complete guide to spacing and pruning lilly pilly hedges in Australia.',
      url: 'https://lillypillyguide.org/lilly-pilly-hedge-spacing-pruning',
    },
    {
      '@type': 'HowTo',
      name: 'How to Space and Prune a Lilly Pilly Hedge',
      step: [
        {
          '@type': 'HowToStep',
          text: 'Determine your target hedge height and calculate spacing using the guide.',
        },
        {
          '@type': 'HowToStep',
          text: 'Plant at recommended spacing with improved soil and adequate drainage.',
        },
        {
          '@type': 'HowToStep',
          text: 'Water regularly for first 8–12 weeks to establish.',
        },
        {
          '@type': 'HowToStep',
          text: 'Begin light pruning after first flush of growth to encourage branching.',
        },
        {
          '@type': 'HowToStep',
          text: 'Prune 2–3 times per year, with main prune after spring flowering.',
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lillypillyguide.org/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Lilly Pilly Hedge Spacing & Pruning',
          item: 'https://lillypillyguide.org/lilly-pilly-hedge-spacing-pruning',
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
  { icon: '📏', label: 'Hedge spacing', value: '0.5–2m', tip: 'Depends on target height' },
  { icon: '✂️', label: 'Pruning frequency', value: '2–3 times/year', tip: 'Light and frequent' },
  { icon: '🌱', label: 'Fill-in time', value: '1–3 years', tip: 'Faster with closer spacing' },
  { icon: '☀️', label: 'Best prune time', value: 'Spring', tip: 'After flowering' },
]

export default function LillyPillyHedgeSpacingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 border-b border-green-200">
          <div className="section-container">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 mb-4 inline-block">
              ← Back to Lilly Pilly Guide
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Lilly Pilly Hedge Spacing & Pruning Guide
            </h1>
            <p className="text-lg text-gray-700 mb-6 max-w-3xl">
              Create a dense, healthy lilly pilly hedge with the right spacing and pruning
              schedule. Learn planting distances, seasonal timing, and techniques for formal
              hedges and informal screens in Australian conditions.
            </p>

            <div className="bg-white/80 rounded-lg p-4 max-w-3xl">
              <h3 className="font-semibold text-gray-900 mb-2">Quick take</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Space plants 0.5–2m apart depending on target height</li>
                <li>• Prune 2–3 times per year for dense hedges</li>
                <li>• AU scene: If you get occasional frost, avoid heavy pruning right before cold snaps and let new growth harden</li>
                <li>• Main prune after spring flowering</li>
                <li>• Fill-in time: 1–3 years</li>
              </ul>
            </div>
          </div>
        </section>

        <DefinitionBox
          otherNames={['Brush cherry', 'Riberry', 'Weeping lilly pilly']}
          bestUses={['Formal hedges', 'Privacy screens', 'Windbreaks', 'Topiary']}
        />

        <MiniSnapshotCards cards={miniSnapshotCards} />
        <Toc sections={tocSections} />

        <section className="section-container" id="quick-answer">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Answer: Spacing + Regular Pruning</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              For a dense lilly pilly hedge, space plants according to your target height: 0.5–0.8m
              for low hedges (under 1m), 0.8–1.2m for medium hedges (1–2m), 1–1.5m for tall hedges
              (2–4m), and 1.5–2m for screens (4m+). Prune lightly 2–3 times per year, with the main
              prune after spring flowering.
            </p>
            <p className="text-gray-700 leading-relaxed">
              <strong>What to do:</strong> Determine your target height before planting. Use closer
              spacing for faster fill-in. Begin light pruning after the first growth flush to
              encourage branching from the base.
            </p>
          </div>
        </section>

        <section className="section-container" id="spacing-guide">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Hedge Spacing Guide</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Proper spacing ensures your hedge fills in while allowing adequate airflow and light.
              Closer spacing fills faster but costs more. Wider spacing takes longer but uses fewer
              plants.
            </p>

            <div className="overflow-x-auto my-6">
              <table className="w-full border border-gray-200 rounded-lg text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Target Hedge Height
                    </th>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Spacing Range
                    </th>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Fill-in Time
                    </th>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Best For
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Low hedge (under 1m)</td>
                    <td className="px-4 py-3">0.5–0.8m apart</td>
                    <td className="px-4 py-3">1–1.5 years</td>
                    <td className="px-4 py-3">Borders, edging</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Medium hedge (1–2m)</td>
                    <td className="px-4 py-3">0.8–1.2m apart</td>
                    <td className="px-4 py-3">1.5–2 years</td>
                    <td className="px-4 py-3">Privacy, screening</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Tall hedge (2–4m)</td>
                    <td className="px-4 py-3">1–1.5m apart</td>
                    <td className="px-4 py-3">2–3 years</td>
                    <td className="px-4 py-3">Tall screening</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Screen (4m+)</td>
                    <td className="px-4 py-3">1.5–2m apart</td>
                    <td className="px-4 py-3">2–3+ years</td>
                    <td className="px-4 py-3">Large blocks, windbreaks</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>What to do:</strong> Check your variety&apos;s expected mature width and adjust
                spacing accordingly. Plants spaced at 60–70% of mature width fill in reasonably fast
                without overcrowding.
              </p>
            </div>
          </div>
        </section>

        <section className="section-container" id="pruning-basics">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Pruning Basics</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Regular pruning is essential for dense, formal hedges. Light, frequent trims are better
              than occasional heavy cuts. The goal is to encourage branching from the base while
              maintaining the desired shape.
            </p>

            <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Pruning Principles</h3>
            <ul className="text-gray-700 space-y-2 mb-4">
              <li>
                <strong>Start early:</strong> Begin light pruning after the first growth flush to
                establish a bushy shape from the start.
              </li>
              <li>
                <strong>Trim frequently:</strong> 2–3 times per year for formal hedges, once or
                twice for informal screens.
              </li>
              <li>
                <strong>Keep wider at base:</strong> Ensure sunlight reaches lower foliage by
                maintaining a slight taper (wider at the base).
              </li>
              <li>
                <strong>Avoid heavy cuts in autumn:</strong> In frost-prone areas, late autumn
                pruning exposes tender new growth to frost damage.
              </li>
            </ul>

            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>What to do:</strong> Mark your target hedge height with stakes and string.
                Prune to just above this line. For newly planted hedges, tip-prune the main stems
                to encourage side branching.
              </p>
            </div>
          </div>
        </section>

        <AdPlaceholder slot="mid-content" />

        <section className="section-container" id="seasonal-calendar">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Seasonal Pruning Calendar</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Timing your pruning optimises regrowth and minimises stress. This calendar applies to
              southern Australia — adjust for your local climate.
            </p>

            <div className="overflow-x-auto my-6">
              <table className="w-full border border-gray-200 rounded-lg text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Season
                    </th>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Months
                    </th>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      What to Do
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Spring</td>
                    <td className="px-4 py-3">Sept–Nov</td>
                    <td className="px-4 py-3">Main prune after flowering. Shape new growth. Tip-prune for density.</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Summer</td>
                    <td className="px-4 py-3">Dec–Feb</td>
                    <td className="px-4 py-3">Light trim to maintain shape. Watch for psyllid and treat if needed.</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Autumn</td>
                    <td className="px-4 py-3">Mar–May</td>
                    <td className="px-4 py-3">Gentle tidy only. Avoid heavy cuts. Prepare for frost season.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Winter</td>
                    <td className="px-4 py-3">Jun–Aug</td>
                    <td className="px-4 py-3">Minimal pruning. Structural cuts if needed. Assess hedge shape.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>What to do:</strong> In frost-prone areas, complete major pruning by early
                autumn so new growth hardens before the first frost. Avoid cutting back to bare wood
                in winter.
              </p>
            </div>
          </div>
        </section>

        <section className="section-container" id="common-mistakes">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Common Mistakes to Avoid</h2>
          <div className="prose prose-gray max-w-3xl">
            <ul className="text-gray-700 space-y-3">
              <li>
                <strong>Planting too close:</strong> Leads to overcrowding, poor airflow, and
                increased disease risk. Follow spacing guidelines.
              </li>
              <li>
                <strong>Waiting to prune:</strong> Delaying pruning until the hedge is overgrown
                makes it harder to establish density. Start early.
              </li>
              <li>
                <strong>Shearing at the same angle:</strong> Repeatedly cutting at the same angle
                creates a woody, leafless exterior. Vary the cut depth slightly.
              </li>
              <li>
                <strong>Neglecting the base:</strong> Failing to keep the hedge wider at the base
                causes lower foliage to thin out from lack of light.
              </li>
              <li>
                <strong>Heavy autumn pruning:</strong> In frost areas, this exposes tender new
                growth to cold damage. Time major pruning for spring.
              </li>
            </ul>

            <div className="bg-blue-50 p-4 rounded-lg mt-4">
              <p className="text-sm text-gray-700">
                <strong>What to do:</strong> Establish a regular pruning schedule from the first
                year. Mark pruning dates in your calendar to avoid neglect.
              </p>
            </div>
          </div>
        </section>

        <BeforeAfterGuidance
          items={[
            {
              before: 'Newly planted, widely spaced seedlings with visible gaps between plants.',
              after: 'Dense, continuous hedge with no visible gaps and lush foliage from base to top.',
              timeframe: '1–3 years depending on spacing and care',
            },
            {
              before: 'Overgrown, irregular hedge with sparse foliage and uneven height.',
              after: 'Neat, formal hedge with uniform shape, dense foliage, and clean lines.',
              timeframe: '1–2 years with regular pruning',
            },
          ]}
        />

        <CareSpecs
          specs={[
            { label: 'Spacing', value: '0.5–2m', detail: 'Based on target hedge height' },
            { label: 'Pruning', value: '2–3 times/year', detail: 'Light and frequent is best' },
            { label: 'Best prune time', value: 'Spring', detail: 'After flowering, before frost risk' },
            { label: 'Fill-in time', value: '1–3 years', detail: 'Faster with closer spacing' },
          ]}
        />

        <div id="faq">
          <FAQAccordion faqs={customFaqs} />
        </div>

        <AdPlaceholder slot="after-faq" />

        <RelatedGuidesGrid
          guides={[
            { title: 'Best Lilly Pilly Varieties', slug: 'best-lilly-pilly-varieties', description: 'Choosing the right variety for your hedge.' },
            { title: 'How to Grow Lilly Pilly', slug: 'how-to-grow-lilly-pilly', description: 'Planting and establishment guide.' },
            { title: 'Lilly Pilly Pruning Calendar', slug: 'lilly-pilly-pruning-calendar', description: 'Detailed month-by-month guide.' },
            { title: 'Lilly Pilly Negatives & Problems', slug: 'lilly-pilly-negatives-problems', description: 'Maintenance considerations.' },
            { title: 'Lilly Pilly Watering Guide', slug: 'lilly-pilly-watering-guide', description: 'Watering for healthy hedge growth.' },
            { title: 'Are Lilly Pilly Roots Invasive?', slug: 'lilly-pilly-roots-invasive', description: 'Safe distances from structures.' },
          ]}
        />
      </main>

      <Footer />
    </>
  )
}

export const metadata = {
  title: 'Lilly Pilly Hedge Spacing & Pruning Guide | Australian Hedges',
  description: 'Complete guide to lilly pilly hedge spacing and pruning in Australia — planting distances, pruning schedules, seasonal calendar, and common mistakes.',
  alternates: { canonical: '/lilly-pilly-hedge-spacing-pruning' },
}
