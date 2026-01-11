'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

const spacingData = [
  {
    targetHeight: 'Low hedge (under 1m)',
    recommendedSpacing: '0.5–0.8m apart',
    plantsPerMetre: '1.25–2 plants',
    fillTime: '6–12 months',
  },
  {
    targetHeight: 'Medium hedge (1–2m)',
    recommendedSpacing: '0.8–1.2m apart',
    plantsPerMetre: '0.8–1.25 plants',
    fillTime: '12–18 months',
  },
  {
    targetHeight: 'Tall hedge (2–4m)',
    recommendedSpacing: '1–1.5m apart',
    plantsPerMetre: '0.65–1 plant',
    fillTime: '18–24 months',
  },
  {
    targetHeight: 'Screen (4m+)',
    recommendedSpacing: '1.5–2m apart',
    plantsPerMetre: '0.5–0.65 plants',
    fillTime: '24–36 months',
  },
]

export default function HedgeSpacingPage() {
  const [hedgeLength, setHedgeLength] = useState<number>(10)
  const [selectedHeight, setSelectedHeight] = useState<string>('medium')

  const spacingOptions: Record<string, { min: number; max: number; label: string }> = {
    low: { min: 0.5, max: 0.8, label: '0.5–0.8m' },
    medium: { min: 0.8, max: 1.2, label: '0.8–1.2m' },
    tall: { min: 1, max: 1.5, label: '1–1.5m' },
    screen: { min: 1.5, max: 2, label: '1.5–2m' },
  }

  const selectedSpacing = spacingOptions[selectedHeight]
  const minPlants = Math.ceil(hedgeLength / selectedSpacing.max)
  const maxPlants = Math.ceil(hedgeLength / selectedSpacing.min)

  return (
    <>
      <Navbar />

      <main className="flex-grow">
        {/* HERO */}
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 border-b border-green-200">
          <div className="section-container">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Lilly Pilly Hedge Spacing: Quick Guide & Calculator
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl">
              Calculate how many lilly pilly plants you need for your hedge. Spacing recommendations for Australian gardens.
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
          {/* SPACING REFERENCE TABLE */}
          <section className="section-container">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Quick Spacing Reference</h2>

            <div className="overflow-x-auto mb-8">
              <table className="w-full border border-gray-200 rounded-lg overflow-hidden text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Target Hedge Height
                    </th>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Recommended Spacing
                    </th>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Plants per Metre
                    </th>
                    <th className="text-left px-4 py-3 font-semibold border-b border-gray-200">
                      Time to Fill In
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {spacingData.map((row, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="px-4 py-3 font-medium">{row.targetHeight}</td>
                      <td className="px-4 py-3">{row.recommendedSpacing}</td>
                      <td className="px-4 py-3">{row.plantsPerMetre}</td>
                      <td className="px-4 py-3">{row.fillTime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* CALCULATOR */}
          <section className="section-container">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Hedge Spacing Calculator</h2>

            <div className="card max-w-2xl">
              <div className="mb-6">
                <label htmlFor="hedgeLength" className="block text-sm font-medium text-gray-700 mb-2">
                  Hedge Length (metres)
                </label>
                <input
                  type="number"
                  id="hedgeLength"
                  min="1"
                  max="100"
                  value={hedgeLength}
                  onChange={(e) => setHedgeLength(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Hedge Height
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Object.entries({
                    low: 'Low (under 1m)',
                    medium: 'Medium (1–2m)',
                    tall: 'Tall (2–4m)',
                    screen: 'Screen (4m+)',
                  }).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedHeight(key)}
                      className={`px-4 py-2 rounded-lg border-2 transition-colors text-sm font-medium ${
                        selectedHeight === key
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
                <p className="text-sm text-gray-600 mb-4">
                  Based on your hedge length of <strong>{hedgeLength}m</strong> and target height of{' '}
                  <strong>{spacingOptions[selectedHeight].label}</strong> spacing:
                </p>
                <div className="flex items-center justify-center gap-8">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-primary-600">{minPlants}</p>
                    <p className="text-sm text-gray-600">to</p>
                    <p className="text-4xl font-bold text-primary-600">{maxPlants}</p>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-gray-900">plants needed</p>
                    <p className="text-sm text-gray-600 mt-1">
                      For faster fill, use the higher number
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* TIPS */}
          <section className="section-container">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Spacing Tips</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-3">For Faster Fill</h3>
                <p className="text-sm text-gray-700">
                  Plant at the closer end of the spacing range. This creates a dense hedge more quickly but costs more upfront.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-3">Consider Mature Width</h3>
                <p className="text-sm text-gray-700">
                  Check your variety's expected mature width. Some varieties spread wider than others and may need more space.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-3">Staggered Planting</h3>
                <p className="text-sm text-gray-700">
                  For extra-thick screens, consider planting in two rows staggered. This creates a denser barrier but uses more plants.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-3">Adjust for Conditions</h3>
                <p className="text-sm text-gray-700">
                  In poor soil or very exposed sites, consider closer spacing to compensate for slower growth.
                </p>
              </div>
            </div>
          </section>

          {/* RELATED LINKS */}
          <section className="section-container">
            <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-4">Related Guides</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/selector" className="text-primary-700 hover:text-primary-800">
                  Lilly Pilly Selector →
                </Link>
                <Link href="/lilly-pilly-hedge-spacing-pruning" className="text-primary-700 hover:text-primary-800">
                  Full Spacing & Pruning Guide →
                </Link>
                <Link href="/varieties" className="text-primary-700 hover:text-primary-800">
                  Variety Comparison →
                </Link>
                <Link href="/care-guide" className="text-primary-700 hover:text-primary-800">
                  Care Guide →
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
