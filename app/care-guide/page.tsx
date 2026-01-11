import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { buildMetadata } from '@/lib/seo/buildMetadata'

export const metadata = buildMetadata({ path: '/care-guide' })

const careSteps = [
  {
    step: 1,
    title: 'Planting',
    description: 'Dig a hole twice as wide as the root ball. Position the plant at the same depth it was in the container. Backfill with soil mixed with compost.',
    tip: 'Establishment: Water daily for the first 1–2 weeks, then every 2–3 days for the next 6–10 weeks.',
    icon: '🌱',
  },
  {
    step: 2,
    title: 'Watering',
    description: 'Deep, infrequent watering encourages strong roots. After establishment, most lilly pillies need watering 1–2 times per week in dry periods.',
    tip: 'Heatwaves: Increase watering frequency. Apply mulch to retain moisture. Check your local council / local water restrictions.',
    icon: '💧',
  },
  {
    step: 3,
    title: 'Fertilising',
    description: 'Apply a balanced slow-release fertiliser in spring and early autumn. Native plant fertilisers are suitable.',
    tip: 'Avoid over-fertilising, which can promote soft psyllid-prone growth. Follow product instructions.',
    icon: '🌿',
  },
  {
    step: 4,
    title: 'Pruning',
    description: 'For hedges, prune lightly 2–3 times per year. The main prune is after flowering in spring. Light, frequent trims work better than heavy cuts.',
    tip: 'Frost warning: Avoid heavy pruning in late autumn in frost-prone areas; new growth may be damaged.',
    icon: '✂️',
  },
  {
    step: 5,
    title: 'Pests',
    description: 'The most common pest is psyllid, which causes bubbly bumps on new leaves. Monitor in spring and summer, remove affected growth promptly.',
    tip: 'Prevention: Good airflow, appropriate fertilising, and encouraging beneficial insects help reduce problems.',
    icon: '🔍',
  },
  {
    step: 6,
    title: 'Soil & Drainage',
    description: 'Lilly pillies prefer well-drained soil rich in organic matter. They tolerate a range of soils but struggle in waterlogged conditions.',
    tip: 'Clay soils: Improve with gypsum and compost. Consider raised beds or mounds if drainage is poor.',
    icon: '🌍',
  },
]

const seasonalCare = [
  {
    season: 'Spring (Sept–Nov)',
    tasks: [
      { task: 'Main pruning after flowering', priority: 'high' },
      { task: 'Apply slow-release fertiliser', priority: 'high' },
      { task: 'Monitor for psyllid on new growth', priority: 'medium' },
      { task: 'Mulch to retain moisture', priority: 'medium' },
    ],
  },
  {
    season: 'Summer (Dec–Feb)',
    tasks: [
      { task: 'Water deeply during heatwaves', priority: 'high' },
      { task: 'Light trims to maintain hedge shape', priority: 'medium' },
      { task: 'Check for pests and disease', priority: 'high' },
    ],
  },
  {
    season: 'Autumn (Mar–May)',
    tasks: [
      { task: 'Reduce watering as temperatures cool', priority: 'medium' },
      { task: 'Gentle tidy-up pruning only', priority: 'low' },
      { task: 'Avoid heavy fertilising', priority: 'medium' },
    ],
  },
  {
    season: 'Winter (Jun–Aug)',
    tasks: [
      { task: 'Minimal watering (rainfall usually sufficient)', priority: 'low' },
      { task: 'Structural pruning if needed', priority: 'low' },
      { task: 'Protect young plants from frost', priority: 'high in frost areas' },
    ],
  },
]

export default function CareGuidePage() {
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
              Lilly Pilly Care Guide: From Planting to Ongoing Maintenance
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl">
              Complete lilly pilly care guide for Australian gardeners. Planting, watering, fertilising, pruning, and maintenance tips for healthy hedges and screens.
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
          {/* CARE STEPS */}
          <section className="section-container">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Six Steps to Healthy Lilly Pillies</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {careSteps.map((step) => (
                <div key={step.step} className="card">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <span className="w-10 h-10 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center mr-3 text-lg">
                      {step.icon}
                    </span>
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-700 mb-3">{step.description}</p>
                  <p className="text-xs text-gray-600 bg-blue-50 p-3 rounded">
                    <strong>Tip:</strong> {step.tip}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* SEASONAL CARE */}
          <section className="section-container">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Seasonal Care Calendar</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {seasonalCare.map((season) => (
                <div key={season.season} className="card">
                  <h3 className="font-semibold text-gray-900 mb-4">{season.season}</h3>
                  <ul className="space-y-2">
                    {season.tasks.map((task) => (
                      <li key={task.task} className="flex items-start text-sm">
                        <span
                          className={`flex-shrink-0 w-2 h-2 rounded-full mt-1.5 mr-3 ${
                            task.priority === 'high'
                              ? 'bg-red-500'
                              : task.priority === 'medium'
                              ? 'bg-yellow-500'
                              : 'bg-green-500'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-gray-700">{task.task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
              <p className="text-sm text-gray-600">
                <strong>Priority key:</strong>{' '}
                <span className="inline-flex items-center">
                  <span className="w-2 h-2 rounded-full bg-red-500 mr-1" /> High
                </span>
                {' | '}
                <span className="inline-flex items-center">
                  <span className="w-2 h-2 rounded-full bg-yellow-500 mr-1" /> Medium
                </span>
                {' | '}
                <span className="inline-flex items-center">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-1" /> Low
                </span>
              </p>
            </div>
          </section>

          {/* ESTABLISHMENT TIMELINE */}
          <section className="section-container">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Establishment Timeline</h2>

            <div className="card">
              <div className="space-y-6">
                <div className="flex">
                  <div className="flex-shrink-0 w-24 font-semibold text-gray-900">Weeks 1–2</div>
                  <div className="flex-grow">
                    <p className="text-sm text-gray-700">Water daily. Check soil moisture — the root ball should not dry out.</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 w-24 font-semibold text-gray-900">Weeks 3–6</div>
                  <div className="flex-grow">
                    <p className="text-sm text-gray-700">Water every 2–3 days. Reduce frequency if rainfall is sufficient.</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 w-24 font-semibold text-gray-900">Weeks 7–12</div>
                  <div className="flex-grow">
                    <p className="text-sm text-gray-700">Water twice weekly. Monitor for signs of stress (wilting, yellowing).</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 w-24 font-semibold text-gray-900">3+ months</div>
                  <div className="flex-grow">
                    <p className="text-sm text-gray-700">
                      Water as needed based on conditions. Established plants are more drought-tolerant but benefit from supplementary watering in dry periods.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* HEDGE SPACING CHEAT SHEET */}
          <section className="section-container">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Hedge Spacing Cheat Sheet</h2>
            <p className="text-gray-600 mb-6">
              Space plants according to your target hedge height. Closer spacing fills in faster.
            </p>

            <div className="card">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 pr-4">Target Hedge Height</th>
                      <th className="text-left py-2">Recommended Spacing</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 pr-4">Low hedge (under 1m)</td>
                      <td className="py-2">0.5–0.8m apart</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 pr-4">Medium hedge (1–2m)</td>
                      <td className="py-2">0.8–1.2m apart</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 pr-4">Tall hedge (2–4m)</td>
                      <td className="py-2">1–1.5m apart</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4">Screen (4m+)</td>
                      <td className="py-2">1.5–2m apart</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-500 mt-4">
                Tip: For faster fill, plant at the closer end of the range. Check your variety's expected mature width.
              </p>
            </div>
          </section>

          {/* PRUNING CALENDAR */}
          <section className="section-container">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Pruning Calendar</h2>
            <p className="text-gray-600 mb-6">
              Light, frequent pruning keeps hedges dense and tidy. Avoid heavy pruning in late autumn.
            </p>

            <div className="card">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 pr-4">Season</th>
                      <th className="text-left py-2">What to Do</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 pr-4">Spring (Sept–Nov)</td>
                      <td className="py-2">Main prune after flowering; shape new growth</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 pr-4">Summer (Dec–Feb)</td>
                      <td className="py-2">Light trim to maintain shape; watch for psyllid</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 pr-4">Autumn (Mar–May)</td>
                      <td className="py-2">Gentle tidy only; avoid hard cuts</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4">Winter (Jun–Aug)</td>
                      <td className="py-2">Minimal pruning; structural cuts if needed</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-500 mt-4">
                Tip: In frost-prone areas, delay heavy pruning until frost risk has passed.
              </p>
            </div>
          </section>

          {/* DETAILED GUIDE LINKS */}
          <section className="section-container">
            <div className="p-5 bg-primary-50 border border-primary-200 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-4">Need More Detail?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/how-to-grow-lilly-pilly" className="text-primary-700 hover:text-primary-800">
                  Full Planting Guide →
                </Link>
                <Link href="/lilly-pilly-watering-guide" className="text-primary-700 hover:text-primary-800">
                  Watering Guide →
                </Link>
                <Link href="/lilly-pilly-pruning-calendar" className="text-primary-700 hover:text-primary-800">
                  Pruning Calendar →
                </Link>
                <Link href="/lilly-pilly-hedge-spacing-pruning" className="text-primary-700 hover:text-primary-800">
                  Hedge Spacing & Pruning →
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
