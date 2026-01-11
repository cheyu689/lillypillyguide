import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

interface GlossaryPageProps {
  title: string
  definition: string
  relatedLinks?: Array<{ title: string; slug: string }>
}

export default function GlossaryPage({ title, definition, relatedLinks }: GlossaryPageProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description: definition,
    url: `https://lillypillyguide.org/glossary/${title.toLowerCase().replace(/ /g, '-')}`,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex-grow">
        <div className="section-container">
          <Link
            href="/"
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-6"
          >
            ← Back to Lilly Pilly Guide
          </Link>

          <h1 className="text-3xl font-bold text-gray-900 mb-6">{title}</h1>

          <div className="prose prose-gray max-w-3xl">
            <div className="card bg-blue-50 border-blue-200 mb-8">
              <h2 className="text-lg font-semibold text-blue-900 mb-3">Definition</h2>
              <p className="text-gray-700 leading-relaxed">{definition}</p>
            </div>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Context for Lilly Pilly</h2>
              <p className="text-gray-700 leading-relaxed">
                This term relates to lilly pilly care and gardening. Understanding these concepts
                helps with troubleshooting, maintenance, and choosing the right variety for your
                Australian garden.
              </p>
            </section>

            {relatedLinks && relatedLinks.length > 0 && (
              <section className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Related Guides</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedLinks.map((link) => (
                    <Link
                      key={link.slug}
                      href={`/${link.slug}`}
                      className="card card-hover block"
                    >
                      <h3 className="font-medium text-gray-900 hover:text-primary-700">
                        {link.title}
                      </h3>
                      <span className="text-sm text-primary-600">Read guide →</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section className="bg-amber-50 border-l-4 border-amber-400 p-5">
              <p className="text-amber-900 font-medium mb-2">Disclaimer</p>
              <p className="text-amber-800 text-sm">
                This glossary entry provides general information only. For specific advice about
                your situation, consult a qualified local professional such as a nursery staff
                member or horticulturist.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
