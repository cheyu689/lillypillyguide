import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { getAllBlogSlugs, getBlogPost } from '@/lib/blogPosts'
import SpacingQuickTable from '@/components/blog/SpacingQuickTable'
import VarietyComparisonTable from '@/components/blog/VarietyComparisonTable'
import CoastalPlantingChecklist from '@/components/blog/CoastalPlantingChecklist'

export const dynamic = 'force-static'

/**
 * Generate static params for all blog posts.
 * This tells Next.js which paths to pre-render at build time.
 */
export async function generateStaticParams() {
  const slugs = getAllBlogSlugs()
  return slugs.map((slug) => ({ slug }))
}

/**
 * Generate metadata for each blog post dynamically.
 */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://lillypillyguide.org'
  const canonical = `${SITE_URL}/blog/${post.slug}`
  const ogImage = `${SITE_URL}/og-image.png`

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: canonical,
    },
    openGraph: {
      type: 'article',
      locale: 'en_AU',
      url: canonical,
      title: post.title,
      description: post.description,
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: [post.author],
      siteName: 'Lilly Pilly Guide',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [ogImage],
    },
  }
}

/**
 * JSON-LD structured data for BlogPosting schema.
 */
function JsonLd({ post }: { post: ReturnType<typeof getBlogPost> }) {
  if (!post) return null

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://lillypillyguide.org'

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: `${SITE_URL}/og-image.png`,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Lilly Pilly Guide',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${post.slug}`,
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    notFound()
  }

  /**
   * Render the appropriate component based on the section component type.
   */
  function renderComponent(componentName: string) {
    switch (componentName) {
      case 'spacing-table':
        return <SpacingQuickTable />
      case 'variety-table':
        return <VarietyComparisonTable />
      case 'coastal-checklist':
        return <CoastalPlantingChecklist />
      default:
        return null
    }
  }

  return (
    <>
      <JsonLd post={post} />
      <Navbar />

      <main className="flex-grow">
        {/* HERO */}
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 border-b border-green-200">
          <div className="section-container">
            <a href="#main-content" className="skip-to-main">
              Skip to main content
            </a>
            <div className="flex items-center gap-2 mb-4">
              <Link
                href="/blog"
                className="text-sm text-primary-600 hover:text-primary-700"
              >
                ← Back to Blog
              </Link>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
              <span>{post.datePublished}</span>
              <span className="text-gray-300">•</span>
              <span>{post.readTime}</span>
              <span className="text-gray-300">•</span>
              <span>{post.author}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block px-3 py-1 bg-white bg-opacity-60 text-gray-700 text-sm rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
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
          {/* BLOG CONTENT */}
          <article className="section-container">
            <div className="max-w-4xl">
              {/* INTRO */}
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                {post.content.intro}
              </p>

              {/* SECTIONS */}
              {post.content.sections.map((section, index) => (
                <div key={index} className="mb-10">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    {section.heading}
                  </h2>

                  {/* Text content - convert newlines to paragraphs */}
                  <div className="prose prose-gray max-w-none mb-4">
                    {section.content.split('\n\n').map((paragraph, pIndex) => {
                      // Handle bullet lists
                      if (paragraph.trim().startsWith('*')) {
                        const items = paragraph.split('\n').map(line => line.replace(/^\*\s*/, ''))
                        return (
                          <ul key={pIndex} className="space-y-2">
                            {items.map((item, iIndex) => (
                              <li key={iIndex} className="flex items-start">
                                <span className="text-primary-600 mr-2 flex-shrink-0">•</span>
                                <span className="text-gray-700">{item}</span>
                              </li>
                            ))}
                          </ul>
                        )
                      }

                      // Handle numbered lists
                      if (paragraph.trim().match(/^\d+\./)) {
                        const items = paragraph.split('\n').map(line => line.replace(/^\d+\.\s*/, ''))
                        return (
                          <ol key={pIndex} className="space-y-2 list-decimal list-inside">
                            {items.map((item, iIndex) => (
                              <li key={iIndex} className="text-gray-700">{item}</li>
                            ))}
                          </ol>
                        )
                      }

                      // Regular paragraph
                      return (
                        <p key={pIndex} className="text-gray-700 mb-4">
                          {paragraph}
                        </p>
                      )
                    })}
                  </div>

                  {/* Component rendering */}
                  {section.component && renderComponent(section.component)}
                </div>
              ))}

              {/* CONCLUSION */}
              <div className="mt-10 p-5 bg-primary-50 border border-primary-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-3">Key Takeaways</h3>
                <p className="text-sm text-gray-700">{post.content.conclusion}</p>
              </div>

              {/* DISCLAIMER IF PRESENT */}
              {post.content.disclaimer && (
                <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <p className="text-xs text-gray-600 italic">{post.content.disclaimer}</p>
                </div>
              )}
            </div>
          </article>

          {/* BACK TO BLOG */}
          <section className="section-container">
            <Link
              href="/blog"
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
            >
              ← Back to All Blog Posts
            </Link>
          </section>

          {/* RELATED POSTS */}
          <section className="section-container">
            <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-4">More Blog Posts</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {getAllBlogSlugs()
                  .filter((s) => s !== slug)
                  .map((otherSlug) => {
                    const otherPost = getBlogPost(otherSlug)
                    if (!otherPost) return null
                    return (
                      <Link
                        key={otherSlug}
                        href={`/blog/${otherSlug}`}
                        className="text-primary-700 hover:text-primary-800"
                      >
                        {otherPost.title} →
                      </Link>
                    )
                  })}
              </div>
            </div>
          </section>

          {/* RELATED GUIDES */}
          <section className="section-container">
            <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-4">Related Guides</h3>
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
