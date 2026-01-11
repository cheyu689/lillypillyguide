import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { buildMetadata } from '@/lib/seo/buildMetadata'

export const metadata = buildMetadata({ path: '/varieties' })

const varietyCategories = [
  {
    category: 'For Formal Hedges',
    varieties: [
      { name: 'Syzygium australe "Aussie Compact"', height: '1–2m', features: 'Dense growth, psyllid resistant', use: 'Low to medium hedges' },
      { name: 'Syzygium australe "Bush Christmas"', height: 'Under 1m', features: 'Dwarf form, compact', use: 'Border or low hedge' },
      { name: 'Waterhousea floribunda', height: '4–8m', features: 'Weeping habit, fast-growing', use: 'Tall screens' },
    ],
  },
  {
    category: 'For Coastal Gardens',
    varieties: [
      { name: 'Syzygium australe forms', height: '3–5m', features: 'Salt tolerant, hardy', use: 'Coastal hedges and screens' },
      { name: 'Acmena smithii (Lilly Pilly)', height: '3–6m', features: 'Hardy, adaptable', use: 'Tough coastal conditions' },
    ],
  },
  {
    category: 'For Small Spaces',
    varieties: [
      { name: 'Syzygium "Tiny Trev"', height: '0.5–1m', features: 'Very dwarf, slow-growing', use: 'Edging and pots' },
      { name: 'Syzygium australe "Mini Pilly"', height: '0.5–1m', features: 'Compact, low maintenance', use: 'Small gardens' },
    ],
  },
  {
    category: 'For Tall Screens',
    varieties: [
      { name: 'Syzygium leuhmannii (Riberry)', height: '5–10m', features: 'Excellent edible fruit, elegant', use: 'Tall screens and specimen' },
      { name: 'Waterhousea floribunda', height: '4–8m', features: 'Weeping form, very fast', use: 'Quick privacy screens' },
    ],
  },
]

const comparisonFactors = [
  {
    factor: 'Psyllid Resistance',
    description: 'Some varieties are bred or selected for resistance to psyllid, the insect that causes leaf pimples. This reduces maintenance and improves appearance.',
    varieties: { best: 'Syzygium "Aussie Compact"', moderate: 'Syzygium australe forms', susceptible: 'Some older Syzygium cultivars' },
  },
  {
    factor: 'Frost Tolerance',
    description: 'Young plants are more susceptible. Established plants generally tolerate light frost, but protection is beneficial in colder areas.',
    varieties: { best: 'Acmena smithii', moderate: 'Syzygium australe', susceptible: 'Tropical Syzygium species' },
  },
  {
    factor: 'Growth Rate',
    description: 'Faster growth means quicker screening but more frequent pruning. Consider how much maintenance you\'re willing to do.',
    varieties: { fast: 'Waterhousea floribunda', moderate: 'Syzygium australe', slow: 'Dwarf cultivars' },
  },
]

export default function VarietiesPage() {
  return (
    <>
      <Navbar />

      <main className="flex-grow">
        {/* HERO */}
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 border-b border-green-200">
          <div className="section-container">
            <a href="#main-content" className="skip-to-main">
              Skip to main content
            </a>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Lilly Pilly Varieties: Choosing the Right Plant for Your Garden
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl">
              Different lilly pilly varieties suit different purposes. Compare options for hedges, screens, small gardens, and coastal conditions.
            </p>
          </div>
        </section>

        {/* DISCLAIMER BANNER */}
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="section-container py-4">
            <p className="text-sm text-amber-800">
              <strong>Disclaimer:</strong> General gardening information only. This site does not provide professional horticultural advice.
            </p>
          </div>
        </div>

        <div id="main-content">
          {/* VARIETY CATEGORIES */}
          <section className="section-container">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Varieties by Use Case</h2>

            <div className="space-y-10">
              {varietyCategories.map((category) => (
                <div key={category.category}>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{category.category}</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border border-gray-200 rounded-lg overflow-hidden text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                            Variety
                          </th>
                          <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                            Height
                          </th>
                          <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                            Key Features
                          </th>
                          <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                            Best For
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {category.varieties.map((variety, idx) => (
                          <tr key={idx} className="border-b border-gray-100">
                            <td className="px-4 py-3 font-medium">{variety.name}</td>
                            <td className="px-4 py-3">{variety.height}</td>
                            <td className="px-4 py-3">{variety.features}</td>
                            <td className="px-4 py-3">{variety.use}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* COMPARISON FACTORS */}
          <section className="section-container">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Key Selection Factors</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {comparisonFactors.map((factor) => (
                <div key={factor.factor} className="card">
                  <h3 className="font-semibold text-gray-900 mb-3">{factor.factor}</h3>
                  <p className="text-sm text-gray-600 mb-4">{factor.description}</p>
                  <div className="space-y-2 text-sm">
                    {Object.entries(factor.varieties).map(([key, value]) => (
                      <div key={key} className="flex">
                        <span className="text-gray-500 w-20 flex-shrink-0 capitalize">{key}:</span>
                        <span className="text-gray-700">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* VARIETY OVERVIEW TABLE FROM HOMEPAGE */}
          <section className="section-container">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Reference by Use</h2>
            <p className="text-gray-600 mb-6">
              Different varieties suit different purposes. Use this table to match your goal to a plant type.
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full border border-gray-200 rounded-lg overflow-hidden text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Use Case
                    </th>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Typical Height
                    </th>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Maintenance
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Formal hedge</td>
                    <td className="px-4 py-3">1–3m (pruned)</td>
                    <td className="px-4 py-3">Regular pruning needed</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Privacy screen</td>
                    <td className="px-4 py-3">3–8m</td>
                    <td className="px-4 py-3">Moderate; shape control optional</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Coastal screening</td>
                    <td className="px-4 py-3">2–5m</td>
                    <td className="px-4 py-3">Moderate; salt-tolerant varieties</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="px-4 py-3">Small courtyard</td>
                    <td className="px-4 py-3">Under 1m (dwarf)</td>
                    <td className="px-4 py-3">Lower maintenance</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Ornamental specimen</td>
                    <td className="px-4 py-3">4–10m</td>
                    <td className="px-4 py-3">Lower; pruning optional</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* DECISION GUIDE */}
          <section className="section-container">
            <div className="p-5 bg-primary-50 border border-primary-200 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Not sure which variety to choose?</h3>
              <p className="text-sm text-gray-700 mb-3">
                Our decision guide walks you through the key factors: space, climate, soil, and maintenance preferences.
              </p>
              <Link
                href="/lilly-pilly-selector"
                className="inline-flex items-center text-sm font-medium text-primary-700 hover:text-primary-800"
              >
                Try the Lilly Pilly Selector →
              </Link>
            </div>
          </section>

          {/* FULL GUIDE LINKS */}
          <section className="section-container">
            <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-4">Related Guides</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/care-guide" className="text-primary-700 hover:text-primary-800">
                  Care Guide →
                </Link>
                <Link href="/lilly-pilly-hedge-spacing-pruning" className="text-primary-700 hover:text-primary-800">
                  Hedge Spacing & Pruning →
                </Link>
                <Link href="/problems-faq" className="text-primary-700 hover:text-primary-800">
                  Problems & FAQ →
                </Link>
                <Link href="/lilly-pilly-coastal-gardens" className="text-primary-700 hover:text-primary-800">
                  Coastal Gardens →
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  )
}
