import Link from 'next/link'

interface RelatedGuide {
  title: string
  slug: string
  description: string
}

export default function RelatedGuidesGrid({ guides }: { guides: RelatedGuide[] }) {
  return (
    <section className="section-container" id="related-guides">
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">Related Guides</h2>
      <p className="text-gray-600 mb-6">Explore more lilly pilly topics</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/${guide.slug}`}
            className="card card-hover block group"
          >
            <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 mb-2">
              {guide.title}
            </h3>
            <p className="text-sm text-gray-600 mb-3">{guide.description}</p>
            <span className="text-xs text-primary-600 font-medium">Read guide →</span>
          </Link>
        ))}
      </div>

      <div className="mt-6 text-center">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          ← Back to Lilly Pilly Guide homepage
        </Link>
      </div>
    </section>
  )
}
