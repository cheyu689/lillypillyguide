import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function DisclaimerPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <div className="section-container">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Disclaimer</h1>

          <div className="prose prose-gray max-w-3xl">
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">General Information</h2>
              <p className="text-gray-700 leading-relaxed">
                All content on Lilly Pilly Guide (https://lillypillyguide.org) is provided for general
                informational purposes only. The information is based on general gardening practices
                and does not constitute professional advice.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">No Professional Advice</h2>
              <p className="text-gray-700 leading-relaxed">
                This website does not provide:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mt-3">
                <li>Professional horticultural or arboricultural advice</li>
                <li>Legal advice regarding property boundaries, regulations, or disputes</li>
                <li>Medical or nutritional advice regarding plant consumption</li>
                <li>Specific local council guidance</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Limitations</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Gardening outcomes vary significantly based on:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Local climate and microclimate conditions</li>
                <li>Soil type and drainage</li>
                <li>Specific plant variety and provenance</li>
                <li>Care and maintenance practices</li>
                <li>Local regulations and water restrictions</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Plant Consumption</h2>
              <p className="text-gray-700 leading-relaxed">
                While lilly pilly fruit is generally considered edible, individuals with allergies or
                sensitivities should exercise caution. This site does not provide definitive guidance
                on food safety. If you have health concerns, consult a qualified health professional.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Local Regulations</h2>
              <p className="text-gray-700 leading-relaxed">
                When this site references regulations, water restrictions, or similar matters, it
                provides general guidance only. Always check with your local council, water authority,
                or relevant government body for current and specific requirements in your area.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Accuracy</h2>
              <p className="text-gray-700 leading-relaxed">
                We endeavour to keep information accurate and up-to-date. However, gardening practices,
                plant classifications, and regulations change. We make no representations or warranties
                of any kind about the completeness, accuracy, reliability, or suitability of the
                information.
              </p>
            </section>

            <section className="bg-amber-50 border-l-4 border-amber-400 p-5 rounded">
              <p className="text-amber-900 font-medium mb-2">Recommendation</p>
              <p className="text-amber-800">
                For specific advice about your situation, consult qualified local professionals such
                as nursery staff, horticulturists, or arborists familiar with conditions in your area.
              </p>
            </section>
          </div>

          <div className="mt-12">
            <Link
              href="/"
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
            >
              ← Back to Lilly Pilly Guide
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export const metadata = {
  title: 'Disclaimer | Lilly Pilly Guide',
  description: 'Disclaimer for Lilly Pilly Guide - general gardening information only.',
  alternates: {
    canonical: '/disclaimer',
  },
}
