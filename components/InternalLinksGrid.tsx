import Link from 'next/link'

const topicPages = [
  {
    title: 'Can You Eat Lilly Pilly Fruit?',
    slug: 'can-you-eat-lilly-pilly-fruit',
    description: 'Edibility, taste, uses, and safety',
  },
  {
    title: 'Lilly Pilly Negatives & Problems',
    slug: 'lilly-pilly-negatives-problems',
    description: 'Drawbacks and issues to be aware of',
  },
  {
    title: 'Are Lilly Pilly Roots Invasive?',
    slug: 'lilly-pilly-roots-invasive',
    description: 'Root systems and safety for structures',
  },
  {
    title: 'Hedge Spacing & Pruning Guide',
    slug: 'lilly-pilly-hedge-spacing-pruning',
    description: 'Planting distances and pruning schedule',
  },
  {
    title: 'Best Lilly Pilly Varieties',
    slug: 'best-lilly-pilly-varieties',
    description: 'Comparing popular options for different needs',
  },
  {
    title: 'How to Grow Lilly Pilly',
    slug: 'how-to-grow-lilly-pilly',
    description: 'Step-by-step planting and care guide',
  },
  {
    title: 'Lilly Pilly Berries: Facts & Uses',
    slug: 'lilly-pilly-berries-facts',
    description: 'All about the fruit and culinary uses',
  },
  {
    title: 'Pests & Diseases',
    slug: 'lilly-pilly-pests-diseases',
    description: 'Psyllid, myrtle rust, and more',
  },
  {
    title: 'Pruning Calendar',
    slug: 'lilly-pilly-pruning-calendar',
    description: 'Season-by-season pruning guide',
  },
  {
    title: 'Watering Guide',
    slug: 'lilly-pilly-watering-guide',
    description: 'How much and how often to water',
  },
]

const auFocusPages = [
  {
    title: 'Lilly Pilly for Coastal Gardens',
    slug: 'lilly-pilly-coastal-gardens',
    description: 'Salt and wind tolerance, seaside tips',
    comingSoon: true,
  },
  {
    title: 'Psyllid Treatment (Australia)',
    slug: 'lilly-pilly-psyllid-treatment-australia',
    description: 'AU-specific advice for psyllid control',
    comingSoon: true,
  },
  {
    title: 'Myrtle Rust in Australia',
    slug: 'lilly-pilly-myrtle-rust-australia',
    description: 'Identification, reporting, and management',
    comingSoon: true,
  },
]

export default function InternalLinksGrid() {
  return (
    <section className="section-container" id="topic-clusters">
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">More In-Depth Guides</h2>
      <p className="text-gray-600 mb-6">Explore each topic in detail</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {topicPages.map((page) => (
          <Link
            key={page.slug}
            href={`/${page.slug}`}
            className="card card-hover block group"
          >
            <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 mb-2">
              {page.title}
            </h3>
            <p className="text-sm text-gray-600">{page.description}</p>
            <span className="text-xs text-primary-600 mt-3 inline-block">
              Read guide →
            </span>
          </Link>
        ))}
      </div>

      <div className="border-t border-gray-200 pt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Coming Soon</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {auFocusPages.map((page) => (
            <div
              key={page.slug}
              className="card border-dashed border-gray-300 bg-gray-50 opacity-75"
            >
              <h3 className="font-semibold text-gray-700 mb-2">{page.title}</h3>
              <p className="text-sm text-gray-500">{page.description}</p>
              <span className="text-xs text-gray-400 mt-3 inline-block">
                Coming soon
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-8 text-center">
        Each page follows a consistent guide template with quick definitions, checklists, troubleshooting, and FAQs.
      </p>
    </section>
  )
}
