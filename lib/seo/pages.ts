export interface SeoPageConfig {
  slug: string
  title: string
  description: string
  h1: string
  canonicalPath: string
  ogImage?: string
}

/**
 * Central SEO configuration for all pages.
 *
 * RULES:
 * - title: max 60 characters
 * - description: 140-160 characters (ideal for search display)
 * - h1: exactly one H1 per page (typically matches title but can be more descriptive)
 * - canonicalPath: relative path without trailing slash (except homepage)
 */
export const seoPages: Record<string, SeoPageConfig> = {
  '/': {
    slug: '',
    title: 'Lilly Pilly Guide: Care, Varieties & Problems | Australia',
    description: 'Practical lilly pilly care for Australian gardens. Expert advice on varieties, planting, pruning, pests (psyllid), and troubleshooting common problems.',
    h1: 'Lilly Pilly Guide: Care, Pruning, Problems, and Quick Answers',
    canonicalPath: '',
  },
  '/varieties': {
    slug: 'varieties',
    title: 'Best Lilly Pilly Varieties for Hedges & Screens | Australia',
    description: 'Compare lilly pilly varieties for Australian gardens. Dwarf forms, tall screens, psyllid-resistant options, and choices for coastal or frost-prone areas.',
    h1: 'Lilly Pilly Varieties: Choosing the Right Plant for Your Garden',
    canonicalPath: '/varieties',
  },
  '/care-guide': {
    slug: 'care-guide',
    title: 'Lilly Pilly Care Guide: Planting, Watering & Pruning',
    description: 'Complete lilly pilly care guide for Australian gardeners. Planting, watering, fertilising, pruning, and maintenance tips for healthy hedges and screens.',
    h1: 'Lilly Pilly Care Guide: From Planting to Ongoing Maintenance',
    canonicalPath: '/care-guide',
  },
  '/problems-faq': {
    slug: 'problems-faq',
    title: 'Lilly Pilly Problems & FAQ: Psyllid, Rust, Troubleshooting',
    description: 'Solve lilly pilly problems: psyllid bumps, myrtle rust, yellowing leaves, root issues. Quick answers to FAQs for Australian home gardeners everywhere.',
    h1: 'Lilly Pilly Problems & FAQ: Troubleshooting Common Issues',
    canonicalPath: '/problems-faq',
  },
  '/hedge-spacing': {
    slug: 'hedge-spacing',
    title: 'Lilly Pilly Hedge Spacing Guide | Calculator & Tips',
    description: 'Quick spacing guide for lilly pilly hedges. Calculate plant distances for low, medium, and tall hedges. Simple spacing calculator for Australian gardeners.',
    h1: 'Lilly Pilly Hedge Spacing: Quick Guide & Calculator',
    canonicalPath: '/hedge-spacing',
  },
  '/selector': {
    slug: 'selector',
    title: 'Lilly Pilly Variety Selector | Choose the Right Plant',
    description: 'Interactive lilly pilly selector tool. Answer questions about your space, climate, and goals to find the perfect variety for your Australian garden.',
    h1: 'Lilly Pilly Selector: Find Your Perfect Variety',
    canonicalPath: '/selector',
  },
  // Cluster pages
  '/can-you-eat-lilly-pilly-fruit': {
    slug: 'can-you-eat-lilly-pilly-fruit',
    title: 'Can You Eat Lilly Pilly Fruit? Taste, Uses & Recipes',
    description: 'Yes, lilly pilly fruit is edible. Learn about flavour profiles, which varieties taste best, storage tips, and how to use berries in jams and sauces.',
    h1: 'Can You Eat Lilly Pilly Fruit?',
    canonicalPath: '/can-you-eat-lilly-pilly-fruit',
  },
  '/lilly-pilly-negatives-problems': {
    slug: 'lilly-pilly-negatives-problems',
    title: 'Lilly Pilly Negatives: Problems to Consider Before Planting',
    description: 'Honest look at lilly pilly downsides: psyllid susceptibility, fruit mess, pruning demands, and maintenance considerations for Australian gardens.',
    h1: 'Lilly Pilly Negatives and Problems to Consider',
    canonicalPath: '/lilly-pilly-negatives-problems',
  },
  '/lilly-pilly-roots-invasive': {
    slug: 'lilly-pilly-roots-invasive',
    title: 'Are Lilly Pilly Roots Invasive? Safe Planting Distances',
    description: 'Understanding lilly pilly root systems. Safe distances from foundations, drains, and paths. Expert guidance for Australian homeowners and gardens.',
    h1: 'Are Lilly Pilly Roots Invasive?',
    canonicalPath: '/lilly-pilly-roots-invasive',
  },
  '/lilly-pilly-hedge-spacing-pruning': {
    slug: 'lilly-pilly-hedge-spacing-pruning',
    title: 'Lilly Pilly Hedge Spacing & Pruning Guide | Australia',
    description: 'Optimal spacing for lilly pilly hedges: low, medium, and tall screens. Pruning schedules, techniques, and establishment tips for Australian conditions.',
    h1: 'Lilly Pilly Hedge Spacing and Pruning Guide',
    canonicalPath: '/lilly-pilly-hedge-spacing-pruning',
  },
  '/best-lilly-pilly-varieties': {
    slug: 'best-lilly-pilly-varieties',
    title: 'Best Lilly Pilly Varieties: Comparison & Selection Guide',
    description: 'Compare top lilly pilly varieties for Australian gardens. Psyllid resistance, growth rates, mature sizes, and best uses for each variety type.',
    h1: 'Best Lilly Pilly Varieties for Your Garden',
    canonicalPath: '/best-lilly-pilly-varieties',
  },
  '/how-to-grow-lilly-pilly': {
    slug: 'how-to-grow-lilly-pilly',
    title: 'How to Grow Lilly Pilly: Planting Guide for Australia',
    description: 'Step-by-step lilly pilly planting guide. Soil preparation, spacing, watering, establishment care, and ongoing maintenance for Australian conditions.',
    h1: 'How to Grow Lilly Pilly: A Complete Planting Guide',
    canonicalPath: '/how-to-grow-lilly-pilly',
  },
  '/lilly-pilly-berries-facts': {
    slug: 'lilly-pilly-berries-facts',
    title: 'Lilly Pilly Berries: Facts, Uses & Variety Comparison',
    description: 'All about lilly pilly berries: edibility, taste differences between varieties, culinary uses, nutritional facts, and harvesting tips for Australian gardeners.',
    h1: 'Lilly Pilly Berries: Facts and Information',
    canonicalPath: '/lilly-pilly-berries-facts',
  },
  '/lilly-pilly-pests-diseases': {
    slug: 'lilly-pilly-pests-diseases',
    title: 'Lilly Pilly Pests & Diseases: Psyllid, Rust, Treatment',
    description: 'Identify and treat lilly pilly pests and diseases. Psyllid, myrtle rust, scale, sooty mould. Prevention and control strategies for Australian gardens.',
    h1: 'Lilly Pilly Pests and Diseases: Identification and Treatment',
    canonicalPath: '/lilly-pilly-pests-diseases',
  },
  '/lilly-pilly-pruning-calendar': {
    slug: 'lilly-pilly-pruning-calendar',
    title: 'Lilly Pilly Pruning Calendar: Month-by-Month Guide',
    description: 'When to prune lilly pillies in Australia. Seasonal pruning calendar for hedges, screens, and specimen plants with climate-specific guidance.',
    h1: 'Lilly Pilly Pruning Calendar',
    canonicalPath: '/lilly-pilly-pruning-calendar',
  },
  '/lilly-pilly-watering-guide': {
    slug: 'lilly-pilly-watering-guide',
    title: 'Lilly Pilly Watering Guide: Establishment to Drought',
    description: 'How often to water lilly pillies. Establishment schedule, summer heatwave advice, drought tolerance, and signs of over/under-watering in Australia.',
    h1: 'Lilly Pilly Watering Guide: From Establishment to Drought',
    canonicalPath: '/lilly-pilly-watering-guide',
  },
  '/lilly-pilly-selector': {
    slug: 'lilly-pilly-selector',
    title: 'Lilly Pilly Selector: Find the Right Variety',
    description: 'Interactive guide to choose the best lilly pilly variety for your garden. Consider space, climate, soil, and maintenance preferences for Australian conditions.',
    h1: 'Lilly Pilly Selector: Find Your Perfect Match',
    canonicalPath: '/lilly-pilly-selector',
  },
  '/lilly-pilly-coastal-gardens': {
    slug: 'lilly-pilly-coastal-gardens',
    title: 'Lilly Pilly Coastal Gardens: Salt & Wind Tolerant Varieties',
    description: 'Best lilly pilly varieties for coastal Australian gardens. Salt tolerance, wind resistance, and planting tips for seaside conditions and coastal areas.',
    h1: 'Lilly Pilly for Coastal Gardens',
    canonicalPath: '/lilly-pilly-coastal-gardens',
  },
  '/lilly-pilly-psyllid-treatment-australia': {
    slug: 'lilly-pilly-psyllid-treatment-australia',
    title: 'Lilly Pilly Psyllid Treatment & Prevention | Australia',
    description: 'Treat and prevent lilly pilly psyllid. Identification, chemical and organic control options, resistant varieties, and seasonal timing for Australian gardens.',
    h1: 'Lilly Pilly Psyllid Treatment Guide for Australia',
    canonicalPath: '/lilly-pilly-psyllid-treatment-australia',
  },
  '/lilly-pilly-myrtle-rust-australia': {
    slug: 'lilly-pilly-myrtle-rust-australia',
    title: 'Myrtle Rust on Lilly Pilly: Identification & Treatment',
    description: 'Identify and treat myrtle rust on lilly pillies. Symptoms, spread prevention, resistant varieties, and management strategies for Australian gardeners.',
    h1: 'Myrtle Rust on Lilly Pilly in Australia',
    canonicalPath: '/lilly-pilly-myrtle-rust-australia',
  },
  // Glossary pages
  '/glossary/psyllid': {
    slug: 'glossary/psyllid',
    title: 'What is Psyllid? Lilly Pilly Pest Explained',
    description: 'Understanding psyllid pests on lilly pillies. Lifecycle, damage caused, identification, and treatment options for Australian gardens and home growers.',
    h1: 'Psyllid: Glossary',
    canonicalPath: '/glossary/psyllid',
  },
  '/glossary/myrtle-rust': {
    slug: 'glossary/myrtle-rust',
    title: 'What is Myrtle Rust? Fungal Disease Explained',
    description: 'Myrtle rust explained: symptoms, spread, impact on lilly pillies, and management strategies for Australian gardeners and home growing conditions.',
    h1: 'Myrtle Rust: Glossary',
    canonicalPath: '/glossary/myrtle-rust',
  },
  '/glossary/hedge-spacing': {
    slug: 'glossary/hedge-spacing',
    title: 'Hedge Spacing Guide for Lilly Pilly',
    description: 'Understanding lilly pilly hedge spacing. How to calculate distances for different heights and varieties in Australian gardens for optimal growth results.',
    h1: 'Hedge Spacing: Glossary',
    canonicalPath: '/glossary/hedge-spacing',
  },
  '/glossary/pruning': {
    slug: 'glossary/pruning',
    title: 'Lilly Pilly Pruning: Techniques Explained',
    description: 'Pruning techniques for lilly pillies. Types of cuts, timing, tools, and methods for hedges, screens, and specimen plants in Australian home gardens.',
    h1: 'Pruning: Glossary',
    canonicalPath: '/glossary/pruning',
  },
  '/glossary/overwatering': {
    slug: 'glossary/overwatering',
    title: 'Overwatering Lilly Pilly: Signs & Solutions',
    description: 'Recognising and fixing overwatered lilly pillies. Symptoms of root rot, recovery steps, and prevention strategies for Australian gardeners and plant health.',
    h1: 'Overwatering: Glossary',
    canonicalPath: '/glossary/overwatering',
  },
  '/glossary/underwatering': {
    slug: 'glossary/underwatering',
    title: 'Underwatering Lilly Pilly: Signs & Solutions',
    description: 'Recognising underwatered lilly pillies. Symptoms of water stress, proper watering techniques, and recovery tips for Australian home gardens and plant care.',
    h1: 'Underwatering: Glossary',
    canonicalPath: '/glossary/underwatering',
  },
  // Legal pages
  '/disclaimer': {
    slug: 'disclaimer',
    title: 'Disclaimer | Lilly Pilly Guide',
    description: 'General gardening information disclaimer. This site provides practical advice but is not a substitute for professional horticultural consultation.',
    h1: 'Disclaimer',
    canonicalPath: '/disclaimer',
  },
  '/privacy': {
    slug: 'privacy',
    title: 'Privacy Policy | Lilly Pilly Guide',
    description: 'Privacy policy for Lilly Pilly Guide. Information collection, use, cookies, and third-party services. Australian privacy compliance and user data.',
    h1: 'Privacy Policy',
    canonicalPath: '/privacy',
  },
}

/**
 * Get SEO config for a specific path.
 * Returns homepage config if path not found.
 */
export function getSeoConfig(path: string): SeoPageConfig {
  // Remove trailing slash for lookup (except root)
  const lookupPath = path === '/' ? '/' : path.replace(/\/$/, '')
  return seoPages[lookupPath] || seoPages['/']
}

/**
 * Get all page paths for sitemap generation.
 */
export function getAllPagePaths(): string[] {
  return Object.values(seoPages).map((page) => page.canonicalPath)
}
