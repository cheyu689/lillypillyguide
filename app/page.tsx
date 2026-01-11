import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Toc from '@/components/Toc'
import SnapshotCards from '@/components/SnapshotCards'
import GoalCards from '@/components/GoalCards'
import CheatSheets from '@/components/CheatSheets'
import TroubleshootingCards from '@/components/TroubleshootingCards'
import VisualIdGrid from '@/components/VisualIdGrid'
import FAQAccordion from '@/components/FAQAccordion'
import InternalLinksGrid from '@/components/InternalLinksGrid'
import AdPlaceholder from '@/components/AdPlaceholder'
import { buildMetadata } from '@/lib/seo/buildMetadata'
import Link from 'next/link'
import Image from 'next/image'

export const metadata = buildMetadata({ path: '/' })

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://lillypillyguide.org/#website',
      url: 'https://lillypillyguide.org/',
      name: 'Lilly Pilly Guide',
      description: 'Practical lilly pilly care guide for Australian gardeners',
      inLanguage: 'en-AU',
      publisher: {
        '@type': 'Organization',
        '@id': 'https://lillypillyguide.org/#organization',
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://lillypillyguide.org/#organization',
      name: 'Lilly Pilly Guide',
      url: 'https://lillypillyguide.org/',
      description: 'Gardening information resource for lilly pilly care in Australia',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Can you eat lilly pilly fruit?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, lilly pilly fruit is edible. The magenta to purple berries can be eaten fresh, used in jams, chutneys, or sauces. flavour varies between varieties.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are the negatives of lilly pilly?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Common issues include susceptibility to psyllid, myrtle rust, and occasional root rot in poorly drained soils. Some varieties drop fruit that can stain paths. Fast growth means regular pruning is needed for hedges.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is another name for lilly pilly?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Lilly pilly refers to several plant species in the Syzygium, Waterhousea, and Acmena genera. Common names include riberry, brush cherry, and weeping lilly pilly.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are lilly pilly roots invasive?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Lilly pilly roots are generally not considered highly invasive. Allow adequate space from foundations, paths, and drains — generally 1–1.5m minimum is recommended.',
          },
        },
        {
          '@type': 'Question',
          name: 'How often should I prune lilly pilly?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'For hedges, prune lightly 2–3 times per year to maintain density and shape. The main prune is usually done after flowering in spring.',
          },
        },
        {
          '@type': 'Question',
          name: 'How far apart should I plant a lilly pilly hedge?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Spacing depends on variety and target height. Low hedges: 0.5–0.8m apart. Medium hedges: 0.8–1.2m. Tall hedges: 1–1.5m. Screens: 1.5–2m.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is lilly pilly good for coastal gardens?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Many lilly pilly varieties tolerate coastal conditions, including wind and salt spray. They are popular choices for screening in seaside gardens.',
          },
        },
        {
          '@type': 'Question',
          name: 'How fast does a lilly pilly hedge grow in Australia?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Most lilly pillies are fast to moderate growers. Expect 30–100cm per year under good conditions. Faster growth means quicker screening but more frequent pruning.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the best lilly pilly for screening?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Popular screening choices include Syzygium australe varieties, Weeping Lilly Pilly for taller screens, and finer-leaf forms for formal looks. Consider mature height, psyllid resistance, and local availability.',
          },
        },
      ],
    },
  ],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="flex-grow">
        {/* HERO */}
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 border-b border-green-200">
          <div className="section-container">
            <a href="#main-content" className="skip-to-main">
              Skip to main content
            </a>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Lilly Pilly Guide: Care, Pruning, Problems, and Quick Answers
                </h1>
                <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl">
                  Practical lilly pilly care for Australian home gardens. From hedges and screening to
                  pest control and troubleshooting — clear, actionable advice without the hype.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/hedge-spacing"
                    className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Hedge Spacing Guide
                  </Link>
                  <Link
                    href="/selector"
                    className="inline-flex items-center px-6 py-3 bg-white text-primary-700 font-medium rounded-lg border-2 border-primary-600 hover:bg-primary-50 transition-colors"
                  >
                    Lilly Pilly Selector
                  </Link>
                  <Link
                    href="/problems-faq"
                    className="inline-flex items-center px-6 py-3 bg-white text-primary-700 font-medium rounded-lg border-2 border-primary-600 hover:bg-primary-50 transition-colors"
                  >
                    Diagnose a Problem
                  </Link>
                </div>
              </div>
              <div className="relative lg:h-96 h-64 lg:mt-0 mt-4">
                <Image
                  src="/images/lilly-pilly-hedge-hero.jpg"
                  alt="Lilly pilly hedge in an Australian home garden"
                  fill
                  className="object-cover rounded-lg shadow-lg"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* DISCLAIMER BANNER */}
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="section-container py-4">
            <p className="text-sm text-amber-800">
              <strong>Disclaimer:</strong> General gardening information only. This site does not
              provide professional horticultural or legal advice.
            </p>
          </div>
        </div>

        <div id="main-content">
          {/* QUICK CARE SNAPSHOT */}
          <SnapshotCards />

          {/* CHOOSE YOUR GOAL */}
          <GoalCards />

          {/* TABLE OF CONTENTS */}
          <Toc />

          {/* WHAT IS LILLY PILLY */}
          <section className="section-container" id="what-is">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">What is Lilly Pilly?</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                Lilly pilly is a common name for several Australian native plant species, primarily
                from the <em>Syzygium</em>, <em>Waterhousea</em>, and <em>Acmena</em> genera.
                These evergreen shrubs and small trees are widely used in home gardens for hedges,
                screens, and ornamental features. They produce glossy foliage, fluffy white or cream
                flowers, and colourful magenta to purple berries.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Popular in both residential and commercial landscapes across Australia, lilly pillies
                are valued for their fast growth, dense foliage, and adaptability to various
                conditions. The fruit is edible and often used in jams, chutneys, and sauces, or
                eaten fresh.
              </p>
              <div className="bg-gray-50 border-l-4 border-gray-400 p-4 my-6">
                <p className="text-sm text-gray-700 italic">
                  Some people spell it differently; this site uses {'"'}lilly pilly{'"'} consistently.
                </p>
              </div>
            </div>
          </section>

          {/* VARIETIES & USES */}
          <section className="section-container" id="varieties-uses">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Varieties & Uses Overview</h2>
            <p className="text-gray-600 mb-6">
              Different varieties suit different purposes. Use this table to match your goal to a
              plant type.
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

            <div className="p-5 bg-primary-50 border border-primary-200 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Not sure which variety to choose?</h3>
              <p className="text-sm text-gray-700 mb-3">
                Our decision guide walks you through the key factors: space, climate, soil, and
                maintenance preferences.
              </p>
              <a
                href="/lilly-pilly-selector"
                className="inline-flex items-center text-sm font-medium text-primary-700 hover:text-primary-800"
              >
                Try the Lilly Pilly Selector →
              </a>
            </div>
          </section>

          {/* CARE BASICS */}
          <section className="section-container" id="care-basics">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Care Basics</h2>
            <p className="text-gray-600 mb-6">
              Follow these steps for healthy, established lilly pillies in Australian conditions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                    1
                  </span>
                  Planting
                </h3>
                <p className="text-sm text-gray-700 mb-3">
                  Dig a hole twice as wide as the root ball. Position the plant at the same depth it
                  was in the container. Backfill with soil mixed with compost.
                </p>
                <p className="text-xs text-gray-600 bg-blue-50 p-3 rounded">
                  <strong>Establishment:</strong> Water daily for the first 1–2 weeks, then every
                  2–3 days for the next 6–10 weeks.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                    2
                  </span>
                  Watering
                </h3>
                <p className="text-sm text-gray-700 mb-3">
                  Deep, infrequent watering encourages strong roots. After establishment, most lilly
                  pillies need watering 1–2 times per week in dry periods.
                </p>
                <p className="text-xs text-gray-600 bg-blue-50 p-3 rounded">
                  <strong>Heatwaves:</strong> Increase watering frequency. Apply mulch to retain
                  moisture. Check your local council / local water restrictions.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                    3
                  </span>
                  Fertilising
                </h3>
                <p className="text-sm text-gray-700 mb-3">
                  Apply a balanced slow-release fertiliser in spring and early autumn. Native plant
                  fertilisers are suitable.
                </p>
                <p className="text-xs text-gray-600 bg-blue-50 p-3 rounded">
                  <strong>Tip:</strong> Avoid over-fertilising, which can promote soft psyllid-prone
                  growth. Follow product instructions.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                    4
                  </span>
                  Pruning
                </h3>
                <p className="text-sm text-gray-700 mb-3">
                  For hedges, prune lightly 2–3 times per year. The main prune is after flowering in
                  spring. Light, frequent trims work better than heavy cuts.
                </p>
                <p className="text-xs text-gray-600 bg-blue-50 p-3 rounded">
                  <strong>Frost warning:</strong> Avoid heavy pruning in late autumn in frost-prone
                  areas; new growth may be damaged.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                    5
                  </span>
                  Pests
                </h3>
                <p className="text-sm text-gray-700 mb-3">
                  The most common pest is psyllid, which causes bubbly bumps on new leaves. Monitor
                  in spring and summer, remove affected growth promptly.
                </p>
                <p className="text-xs text-gray-600 bg-blue-50 p-3 rounded">
                  <strong>Prevention:</strong> Good airflow, appropriate fertilising, and encouraging
                  beneficial insects help reduce problems.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                    6
                  </span>
                  Soil & Drainage
                </h3>
                <p className="text-sm text-gray-700 mb-3">
                  Lilly pillies prefer well-drained soil rich in organic matter. They tolerate a range
                  of soils but struggle in waterlogged conditions.
                </p>
                <p className="text-xs text-gray-600 bg-blue-50 p-3 rounded">
                  <strong>Clay soils:</strong> Improve with gypsum and compost. Consider raised beds
                  or mounds if drainage is poor.
                </p>
              </div>
            </div>

            <div className="p-5 bg-primary-50 border border-primary-200 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>Detailed guide:</strong>{' '}
                <a href="/how-to-grow-lilly-pilly" className="text-primary-700 font-medium">
                  Read the full planting and care guide →
                </a>
              </p>
            </div>
          </section>

          {/* AD PLACEHOLDER MID-CONTENT */}
          <AdPlaceholder slot="mid-content" />

          {/* VISUAL ID */}
          <VisualIdGrid />

          {/* CHEAT SHEETS */}
          <CheatSheets />

          {/* PROBLEMS & FAQ */}
          <TroubleshootingCards />
          <div className="section-container!-mt-8">
            <FAQAccordion />
          </div>

          {/* AD PLACEHOLDER AFTER FAQ */}
          <AdPlaceholder slot="after-faq" />

          {/* TOPIC CLUSTERS */}
          <InternalLinksGrid />
        </div>
      </main>

      <Footer />
    </>
  )
}
