import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { getAllBlogPosts } from '@/lib/blogPosts'

export const dynamic = 'force-static'

export default function BlogIndexPage() {
  const posts = getAllBlogPosts()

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
              Lilly Pilly Blog
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl">
              In-depth guides and articles about lilly pilly privacy hedges, care, and selection for Australian gardens.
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
          {/* BLOG POSTS GRID */}
          <section className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.map((post) => {
                // Display Updated date if dateModified is later than datePublished
                const displayDate = post.dateModified > post.datePublished
                  ? post.dateModified
                  : post.datePublished
                const dateLabel = post.dateModified > post.datePublished
                  ? 'Updated'
                  : 'Published'

                return (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="block card card-hover"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs text-gray-500">{dateLabel} {displayDate}</span>
                      <span className="text-gray-300">•</span>
                      <span className="text-xs text-gray-500">{post.readTime}</span>
                    </div>

                  <h2 className="text-xl font-semibold text-gray-900 mb-3 hover:text-primary-700 transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                    {post.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
                )
              })}
            </div>
          </section>

          {/* RELATED LINKS */}
          <section className="section-container">
            <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-4">More Resources</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/varieties" className="text-primary-700 hover:text-primary-800">
                  Variety Comparison →
                </Link>
                <Link href="/care-guide" className="text-primary-700 hover:text-primary-800">
                  Care Guide →
                </Link>
                <Link href="/hedge-spacing" className="text-primary-700 hover:text-primary-800">
                  Hedge Spacing Calculator →
                </Link>
                <Link href="/selector" className="text-primary-700 hover:text-primary-800">
                  Lilly Pilly Selector →
                </Link>
                <Link href="/problems-faq" className="text-primary-700 hover:text-primary-800">
                  Problems & FAQ →
                </Link>
                <Link href="/lilly-pilly-coastal-gardens" className="text-primary-700 hover:text-primary-800">
                  Coastal Gardens Guide →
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
