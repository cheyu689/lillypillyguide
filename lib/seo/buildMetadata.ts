import { Metadata } from 'next'
import { getSeoConfig } from './pages'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://lillypillyguide.org'
const DEFAULT_OG_IMAGE = '/og-image.png'

export interface BuildMetadataOptions {
  path: string
  ogImage?: string
}

/**
 * Build consistent metadata for any page from the central SEO config.
 *
 * @param options.path - The route path (e.g., '/', '/varieties', '/care-guide')
 * @param options.ogImage - Optional custom OG image (defaults to /og-image.png)
 * @returns Next.js Metadata object
 */
export function buildMetadata(options: BuildMetadataOptions): Metadata {
  const { path, ogImage } = options
  const config = getSeoConfig(path)

  // Build canonical URL
  const canonical = config.canonicalPath === ''
    ? SITE_URL
    : `${SITE_URL}${config.canonicalPath}`

  // Build OG image URL
  const ogImageUrl = ogImage
    ? (ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`)
    : `${SITE_URL}${DEFAULT_OG_IMAGE}`

  return {
    title: config.title,
    description: config.description,
    alternates: {
      canonical: canonical,
    },
    openGraph: {
      type: 'website',
      locale: 'en_AU',
      url: canonical,
      title: config.title,
      description: config.description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: config.title,
        },
      ],
      siteName: 'Lilly Pilly Guide',
    },
    twitter: {
      card: 'summary_large_image',
      title: config.title,
      description: config.description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

/**
 * Validate SEO constraints.
 * Throws errors with descriptive messages if constraints are violated.
 */
export function validateSeoConstraints(config: ReturnType<typeof getSeoConfig>): void {
  // Title max 60 chars
  if (config.title.length > 60) {
    throw new Error(
      `SEO Error: Title too long (${config.title.length} chars). Max 60 allowed.\n` +
      `Title: "${config.title}"\n` +
      `Path: ${config.canonicalPath}`
    )
  }

  // Description 140-160 chars
  if (config.description.length < 140 || config.description.length > 160) {
    throw new Error(
      `SEO Error: Description must be 140-160 chars (currently ${config.description.length}).\n` +
      `Description: "${config.description}"\n` +
      `Path: ${config.canonicalPath}`
    )
  }

  // Canonical path should start with / (or be empty for homepage)
  if (config.canonicalPath !== '' && !config.canonicalPath.startsWith('/')) {
    throw new Error(
      `SEO Error: Canonical path must start with "/" (or be empty for homepage).\n` +
      `Path: ${config.canonicalPath}`
    )
  }
}
