#!/usr/bin/env tsx

/**
 * SEO Validation Script
 *
 * This script validates SEO metadata for all routes defined in the SEO map.
 * It checks:
 * - Title exists and length <= 60 chars
 * - Meta description exists and length 140-160 chars
 * - Canonical URL exists and starts with SITE_URL
 * - Exactly one H1 tag
 * - OG tags (title, description, image)
 * - Twitter card tags
 *
 * Usage: npm run seo:check
 */

import { seoPages, getAllPagePaths } from '../lib/seo/pages.js'
import { validateSeoConstraints } from '../lib/seo/buildMetadata.js'
import { readFileSync, existsSync } from 'fs'
import { join } from 'path'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://lillypillyguide.org'

interface SeoValidationError {
  path: string
  field: string
  message: string
}

const errors: SeoValidationError[] = []

function validateHtmlContent(html: string, path: string): void {
  // Check for exactly one H1
  const h1Matches = html.match(/<h1[^>]*>/gi)
  const h1Count = h1Matches?.length || 0

  if (h1Count === 0) {
    errors.push({
      path,
      field: 'H1',
      message: 'No H1 tag found',
    })
  } else if (h1Count > 1) {
    errors.push({
      path,
      field: 'H1',
      message: `Found ${h1Count} H1 tags, expected exactly 1`,
    })
  }

  // Check for title tag
  const titleMatch = html.match(/<title>(.*?)<\/title>/i)
  if (!titleMatch) {
    errors.push({
      path,
      field: 'title',
      message: 'No title tag found',
    })
  } else {
    const title = titleMatch[1]
    if (title.length > 60) {
      errors.push({
        path,
        field: 'title',
        message: `Title too long (${title.length} chars), max 60 allowed: "${title}"`,
      })
    }
  }

  // Check for meta description
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i)
  if (!descMatch) {
    errors.push({
      path,
      field: 'description',
      message: 'No meta description found',
    })
  } else {
    const desc = descMatch[1]
    if (desc.length < 140 || desc.length > 160) {
      errors.push({
        path,
        field: 'description',
        message: `Description must be 140-160 chars (currently ${desc.length}): "${desc}"`,
      })
    }
  }

  // Check for canonical
  const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)
  if (!canonicalMatch) {
    errors.push({
      path,
      field: 'canonical',
      message: 'No canonical link found',
    })
  } else {
    const canonical = canonicalMatch[1]
    if (!canonical.startsWith(SITE_URL)) {
      errors.push({
        path,
        field: 'canonical',
        message: `Canonical must start with ${SITE_URL}, got: ${canonical}`,
      })
    }
  }

  // Check OG tags
  const ogTitleMatch = html.match(/<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']+)["']/i)
  if (!ogTitleMatch) {
    errors.push({
      path,
      field: 'og:title',
      message: 'No og:title meta tag found',
    })
  }

  const ogDescMatch = html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']+)["']/i)
  if (!ogDescMatch) {
    errors.push({
      path,
      field: 'og:description',
      message: 'No og:description meta tag found',
    })
  }

  const ogImageMatch = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i)
  if (!ogImageMatch) {
    errors.push({
      path,
      field: 'og:image',
      message: 'No og:image meta tag found',
    })
  }

  // Check Twitter card
  const twitterCardMatch = html.match(/<meta[^>]*name=["']twitter:card["'][^>]*content=["']([^"']+)["']/i)
  if (!twitterCardMatch) {
    errors.push({
      path,
      field: 'twitter:card',
      message: 'No twitter:card meta tag found',
    })
  }
}

function validateSeoConfig() {
  console.log('🔍 Validating SEO config...\n')

  for (const [path, config] of Object.entries(seoPages)) {
    try {
      validateSeoConstraints(config)
      console.log(`✅ ${path}: Config valid`)
    } catch (error) {
      if (error instanceof Error) {
        console.log(`❌ ${path}: ${error.message}`)
        errors.push({
          path,
          field: 'config',
          message: error.message,
        })
      }
    }
  }

  console.log('')
}

function validateBuiltFiles() {
  console.log('🔍 Validating built HTML files...\n')

  const outDir = join(process.cwd(), 'out')
  const paths = getAllPagePaths()

  for (const path of paths) {
    // Convert path to file path
    let filePath = path === '' ? 'index.html' : `${path.replace(/^\//, '')}/index.html`
    const fullPath = join(outDir, filePath)

    if (!existsSync(fullPath)) {
      console.log(`⚠️  ${path}: File not found at ${fullPath}`)
      continue
    }

    try {
      const html = readFileSync(fullPath, 'utf-8')
      const initialErrorCount = errors.length
      validateHtmlContent(html, path)

      if (errors.length === initialErrorCount) {
        console.log(`✅ ${path}: HTML valid`)
      } else {
        console.log(`❌ ${path}: HTML validation failed`)
      }
    } catch (error) {
      console.log(`❌ ${path}: Failed to read file - ${error}`)
    }
  }

  console.log('')
}

function main() {
  console.log('\n🔍 SEO Validation for Lilly Pilly Guide')
  console.log('='.repeat(50) + '\n')

  // Always validate config
  validateSeoConfig()

  // Validate built files if out directory exists
  const outDir = join(process.cwd(), 'out')
  if (existsSync(outDir)) {
    validateBuiltFiles()
  } else {
    console.log('⚠️  No "out" directory found. Run "npm run build" first to validate HTML.\n')
  }

  // Print summary
  console.log('='.repeat(50))
  if (errors.length === 0) {
    console.log('\n✅ All SEO validations passed!\n')
    process.exit(0)
  } else {
    console.log(`\n❌ ${errors.length} error(s) found:\n`)
    errors.forEach((error, index) => {
      console.log(`${index + 1}. [${error.path}] ${error.field}`)
      console.log(`   ${error.message}\n`)
    })
    process.exit(1)
  }
}

main()
