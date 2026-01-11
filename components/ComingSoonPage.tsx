import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

interface ComingSoonPageProps {
  title: string
  description: string
  slug: string
}

export default function ComingSoonPage({ title, description, slug }: ComingSoonPageProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description: description,
    url: `https://lillypillyguide.org/${slug}`,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex-grow flex items-center justify-center">
        <div className="section-container text-center py-16">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h1>
            <p className="text-lg text-gray-600 mb-8">{description}</p>

            <div className="bg-primary-50 border border-primary-200 rounded-lg p-8 mb-8">
              <div className="text-5xl mb-4" aria-hidden="true">
                🌱
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Coming Soon</h2>
              <p className="text-gray-600 mb-6">
                This guide is being written. It will follow our standard template with quick
                definitions, checklists, troubleshooting steps, and FAQs — all tailored for
                Australian gardeners.
              </p>
              <p className="text-sm text-gray-500">
                In the meantime, explore the{' '}
                <Link href="/" className="text-primary-700 font-medium hover:underline">
                  homepage
                </Link>{' '}
                for lilly pilly care basics.
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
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
