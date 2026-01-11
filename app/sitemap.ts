import type { MetadataRoute } from 'next'
import { getAllBlogSlugs } from '@/lib/blogPosts'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://lillypillyguide.org'

  // Core pages
  const corePages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/varieties`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/care-guide`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/problems-faq`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/hedge-spacing`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/selector`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
  ]

  // Topic cluster pages
  const topicPages = [
    'can-you-eat-lilly-pilly-fruit',
    'lilly-pilly-negatives-problems',
    'lilly-pilly-roots-invasive',
    'lilly-pilly-hedge-spacing-pruning',
    'best-lilly-pilly-varieties',
    'how-to-grow-lilly-pilly',
    'lilly-pilly-berries-facts',
    'lilly-pilly-pests-diseases',
    'lilly-pilly-pruning-calendar',
    'lilly-pilly-watering-guide',
    'lilly-pilly-coastal-gardens',
    'lilly-pilly-psyllid-treatment-australia',
    'lilly-pilly-myrtle-rust-australia',
    'lilly-pilly-selector',
  ].map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // Legal pages
  const legalPages = [
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
  ]

  // Glossary pages
  const glossaryPages = [
    'glossary/psyllid',
    'glossary/myrtle-rust',
    'glossary/hedge-spacing',
    'glossary/pruning',
    'glossary/overwatering',
    'glossary/underwatering',
  ].map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }))

  // Blog pages
  const blogSlugs = getAllBlogSlugs()
  const blogPages = blogSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...corePages, ...topicPages, ...legalPages, ...glossaryPages, ...blogPages]
}
