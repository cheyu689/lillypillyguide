'use client'

import { useState } from 'react'
import Link from 'next/link'

interface Problem {
  title: string
  causes: string[]
  action: string
  disclaimer?: boolean
}

interface FAQ {
  q: string
  a: string
}

interface ProblemsFaqClientProps {
  problems: Problem[]
  faqs: FAQ[]
}

export default function ProblemsFaqClient({ problems, faqs }: ProblemsFaqClientProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

  return (
    <>
      <main className="flex-grow">
        {/* HERO */}
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 border-b border-green-200">
          <div className="section-container">
            <a href="#main-content" className="skip-to-main">
              Skip to main content
            </a>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Lilly Pilly Problems & FAQ: Troubleshooting Common Issues
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl">
              Solve lilly pilly problems: psyllid, myrtle rust, yellowing leaves, root issues. FAQs answered for Australian gardeners.
            </p>
          </div>
        </section>

        {/* DISCLAIMER BANNER */}
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="section-container py-4">
            <p className="text-sm text-amber-800">
              <strong>Disclaimer:</strong> General gardening information only. This site does not provide professional horticultural or pest control advice.
            </p>
          </div>
        </div>

        <div id="main-content">
          {/* TROUBLESHOOTING PROBLEMS */}
          <section className="section-container">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Common Problems</h2>
            <p className="text-gray-600 mb-6">Quick reference for the most frequently seen issues</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {problems.map((problem, index) => (
                <div key={index} className="card">
                  <h3 className="font-semibold text-gray-900 mb-3">{problem.title}</h3>
                  <ul className="text-sm text-gray-600 space-y-1 mb-3">
                    {problem.causes.map((cause, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-primary-600 mr-2">•</span>
                        <span>{cause}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded border-l-4 border-primary-500">
                    <strong>What to do:</strong> {problem.action}
                  </p>
                  {problem.disclaimer && (
                    <p className="text-xs text-gray-500 mt-3 italic">
                      This is general guidance only. Check with your local nursery or agriculture department for region-specific advice.
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="p-4 bg-primary-50 border border-primary-200 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>Need more detail?</strong>{' '}
                <Link href="/lilly-pilly-pests-diseases" className="text-primary-700 font-medium">
                  See full pests & diseases guide →
                </Link>
              </p>
            </div>
          </section>

          {/* FAQ ACCORDION */}
          <section className="section-container">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Frequently Asked Questions</h2>
            <p className="text-gray-600 mb-6">Quick answers to common lilly pilly questions</p>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                    className="w-full text-left px-5 py-4 bg-white hover:bg-gray-50 transition-colors flex justify-between items-center"
                    aria-expanded={openFaqIndex === index}
                  >
                    <span className="font-medium text-gray-900 pr-4">{faq.q}</span>
                    <span
                      className={`flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full border-2 transition-colors ${
                        openFaqIndex === index
                          ? 'border-primary-500 bg-primary-500 text-white'
                          : 'border-gray-300 text-gray-500'
                      }`}
                      aria-hidden="true"
                    >
                      {openFaqIndex === index ? '−' : '+'}
                    </span>
                  </button>
                  {openFaqIndex === index && (
                    <div className="px-5 py-4 bg-gray-50 border-t border-gray-100">
                      <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* PROBLEM-SOLVING GUIDE LINKS */}
          <section className="section-container">
            <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-4">Related Guides</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/care-guide" className="text-primary-700 hover:text-primary-800">
                  Care Guide →
                </Link>
                <Link href="/varieties" className="text-primary-700 hover:text-primary-800">
                  Variety Selection →
                </Link>
                <Link href="/lilly-pilly-pests-diseases" className="text-primary-700 hover:text-primary-800">
                  Pests & Diseases →
                </Link>
                <Link href="/lilly-pilly-psyllid-treatment-australia" className="text-primary-700 hover:text-primary-800">
                  Psyllid Treatment →
                </Link>
                <Link href="/lilly-pilly-myrtle-rust-australia" className="text-primary-700 hover:text-primary-800">
                  Myrtle Rust →
                </Link>
                <Link href="/glossary/overwatering" className="text-primary-700 hover:text-primary-800">
                  Overwatering →
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
