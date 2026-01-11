'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

type SpaceOption = 'small' | 'medium' | 'large'
type ClimateOption = 'coastal' | 'frost' | 'normal'
type MaintenanceOption = 'low' | 'medium' | 'high'
type GoalOption = 'hedge' | 'screen' | 'specimen'

interface SelectionState {
  space: SpaceOption | null
  climate: ClimateOption | null
  maintenance: MaintenanceOption | null
  goal: GoalOption | null
}

const recommendations: Record<
  string,
  { title: string; description: string; varieties: string[]; link: string }
> = {
  small_hedge_low: {
    title: 'Dwarf Lilly Pilly',
    description: 'Compact varieties like "Tiny Trev" or "Sublime" for small hedges under 1m.',
    varieties: ['Syzygium "Tiny Trev"', 'Syzygium "Sublime"', 'Syzygium australe "Bush Christmas"'],
    link: '/varieties',
  },
  small_hedge_medium: {
    title: 'Compact Hedging Lilly Pilly',
    description: 'Dwarf forms that respond well to regular pruning for neat borders.',
    varieties: ['Syzygium australe "Mini Pilly"', 'Acmena smithii "Dwarf"'],
    link: '/varieties',
  },
  medium_hedge_low: {
    title: 'Psyllid-Resistant Lilly Pilly',
    description: 'Low-maintenance varieties that look good with minimal pruning.',
    varieties: ['Syzygium "Aussie Compact"', 'Syzygium australe select forms'],
    link: '/varieties',
  },
  medium_hedge_medium: {
    title: 'Standard Hedge Lilly Pilly',
    description: 'Reliable hedging varieties for 1–2m height with regular pruning.',
    varieties: ['Syzygium australe', 'Acmena smithii'],
    link: '/varieties',
  },
  large_hedge_high: {
    title: 'Fast-Growing Screen',
    description: 'Quick-growing tall varieties for rapid screening.',
    varieties: ['Waterhousea floribunda (Weeping Lilly Pilly)', 'Syzygium leuhmannii (Riberry)'],
    link: '/varieties',
  },
  large_screen_coastal: {
    title: 'Coastal Tolerant Screen',
    description: 'Salt and wind tolerant varieties for seaside conditions.',
    varieties: ['Syzygium australe coastal forms', 'Acmena smithii'],
    link: '/lilly-pilly-coastal-gardens',
  },
  large_screen_frost: {
    title: 'Frost-Resistant Screen',
    description: 'Hardier varieties that tolerate colder conditions.',
    varieties: ['Acmena smithii', 'Syzygium australe hardy forms'],
    link: '/varieties',
  },
  large_specimen_low: {
    title: 'Feature Tree',
    description: 'Lilly pillies that grow into attractive small trees with minimal care.',
    varieties: ['Syzygium leuhmannii (Riberry)', 'Waterhousea floribunda'],
    link: '/varieties',
  },
  default: {
    title: 'Versatile Lilly Pilly',
    description: 'Popular all-purpose varieties suitable for most Australian gardens.',
    varieties: ['Syzygium australe', 'Acmena smithii'],
    link: '/varieties',
  },
}

export default function SelectorPage() {
  const [selection, setSelection] = useState<SelectionState>({
    space: null,
    climate: null,
    maintenance: null,
    goal: null,
  })
  const [step, setStep] = useState<number>(1)

  const handleSelection = (key: keyof SelectionState, value: any) => {
    setSelection((prev) => ({ ...prev, [key]: value }))
    if (step < 4) {
      setStep(step + 1)
    }
  }

  const getRecommendation = () => {
    const { space, climate, maintenance, goal } = selection

    if (!space || !climate || !maintenance || !goal) {
      return null
    }

    const key = `${space}_${goal}_${maintenance === 'low' ? climate : climate}`
    return recommendations[key as keyof typeof recommendations] || recommendations.default
  }

  const recommendation = getRecommendation()

  return (
    <>
      <Navbar />

      <main className="flex-grow">
        {/* HERO */}
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 border-b border-green-200">
          <div className="section-container">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Lilly Pilly Selector: Find Your Perfect Variety
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl">
              Answer a few questions about your garden to find the best lilly pilly variety for your needs.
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
          {/* STEPS */}
          <section className="section-container">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-gray-900">
                  Step {step} of 4
                </h2>
                {step > 1 && (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    ← Back
                  </button>
                )}
              </div>

              {/* Progress bar */}
              <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>

              {step === 1 && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    How much space do you have?
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      {
                        value: 'small',
                        title: 'Small Space',
                        description: 'Under 2m wide, courtyard, or pots',
                      },
                      {
                        value: 'medium',
                        title: 'Medium Space',
                        description: '2–4m wide, standard suburban yard',
                      },
                      {
                        value: 'large',
                        title: 'Large Space',
                        description: 'Over 4m wide, acreage or rural',
                      },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleSelection('space', option.value)}
                        className={`card card-hover text-left p-6 ${
                          selection.space === option.value
                            ? 'ring-2 ring-primary-500'
                            : ''
                        }`}
                      >
                        <h4 className="font-semibold text-gray-900 mb-2">
                          {option.title}
                        </h4>
                        <p className="text-sm text-gray-600">{option.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    What's your climate like?
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      {
                        value: 'coastal',
                        title: 'Coastal',
                        description: 'Within 5km of coast, salty air',
                      },
                      {
                        value: 'frost',
                        title: 'Frost-Prone',
                        description: 'Regular frosts in winter',
                      },
                      {
                        value: 'normal',
                        title: 'Temperate',
                        description: 'Mild climate, no extremes',
                      },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleSelection('climate', option.value)}
                        className={`card card-hover text-left p-6 ${
                          selection.climate === option.value
                            ? 'ring-2 ring-primary-500'
                            : ''
                        }`}
                      >
                        <h4 className="font-semibold text-gray-900 mb-2">
                          {option.title}
                        </h4>
                        <p className="text-sm text-gray-600">{option.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    How much maintenance can you do?
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      {
                        value: 'low',
                        title: 'Low Maintenance',
                        description: 'Minimal pruning, easy-care',
                      },
                      {
                        value: 'medium',
                        title: 'Medium Maintenance',
                        description: 'Regular pruning 2-3 times per year',
                      },
                      {
                        value: 'high',
                        title: 'High Maintenance',
                        description: 'Frequent pruning for formal hedges',
                      },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleSelection('maintenance', option.value)}
                        className={`card card-hover text-left p-6 ${
                          selection.maintenance === option.value
                            ? 'ring-2 ring-primary-500'
                            : ''
                        }`}
                      >
                        <h4 className="font-semibold text-gray-900 mb-2">
                          {option.title}
                        </h4>
                        <p className="text-sm text-gray-600">{option.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    What's your main goal?
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      {
                        value: 'hedge',
                        title: 'Formal Hedge',
                        description: 'Neat, trimmed boundary or screen',
                      },
                      {
                        value: 'screen',
                        title: 'Privacy Screen',
                        description: 'Tall barrier for privacy or wind',
                      },
                      {
                        value: 'specimen',
                        title: 'Feature Tree',
                        description: 'Ornamental focal point',
                      },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleSelection('goal', option.value)}
                        className={`card card-hover text-left p-6 ${
                          selection.goal === option.value
                            ? 'ring-2 ring-primary-500'
                            : ''
                        }`}
                      >
                        <h4 className="font-semibold text-gray-900 mb-2">
                          {option.title}
                        </h4>
                        <p className="text-sm text-gray-600">{option.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RECOMMENDATION */}
            {recommendation && (
              <div className="card bg-gradient-to-br from-primary-50 to-emerald-50 border-2 border-primary-200">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  Your Recommendation: {recommendation.title}
                </h2>
                <p className="text-gray-700 mb-6">{recommendation.description}</p>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">
                    Suggested Varieties:
                  </h4>
                  <ul className="space-y-2">
                    {recommendation.varieties.map((variety, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-primary-600 mr-2">•</span>
                        <span className="text-gray-700">{variety}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={recommendation.link}
                  className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Learn More About These Varieties →
                </Link>
              </div>
            )}
          </section>

          {/* START OVER */}
          {step === 4 && recommendation && (
            <section className="section-container">
              <button
                onClick={() => {
                  setSelection({
                    space: null,
                    climate: null,
                    maintenance: null,
                    goal: null,
                  })
                  setStep(1)
                }}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Start Over →
              </button>
            </section>
          )}

          {/* RELATED LINKS */}
          <section className="section-container">
            <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-4">Related Guides</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/hedge-spacing" className="text-primary-700 hover:text-primary-800">
                  Hedge Spacing Calculator →
                </Link>
                <Link href="/varieties" className="text-primary-700 hover:text-primary-800">
                  Variety Comparison →
                </Link>
                <Link href="/care-guide" className="text-primary-700 hover:text-primary-800">
                  Care Guide →
                </Link>
                <Link href="/lilly-pilly-selector" className="text-primary-700 hover:text-primary-800">
                  Original Lilly Pilly Selector →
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
