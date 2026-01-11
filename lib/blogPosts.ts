export interface BlogPost {
  slug: string
  title: string
  description: string
  tags: string[]
  datePublished: string
  dateModified: string
  author: string
  readTime: string
  content: BlogPostContent
}

export interface BlogPostContent {
  intro: string
  sections: BlogPostSection[]
  conclusion: string
  disclaimer?: string
}

export interface BlogPostSection {
  heading: string
  content: string
  component?: 'spacing-table' | 'variety-table' | 'coastal-checklist'
}

/**
 * Blog posts data for Lilly Pilly Guide.
 *
 * ANTI-HALLUCINATION GUARDRAILS:
 * - Use ranges for all numeric guidance (e.g., "0.8-1.2m", "2-4 times per year")
 * - Avoid absolute claims about growth rates or maturity timelines
 * - Include "varies by cultivar" and site-specific language
 * - Don't recommend specific named cultivars unless user-requested
 * - Include disclaimers where appropriate
 */
export const blogPosts: BlogPost[] = [
  {
    slug: 'fast-growing-privacy-hedge-lilly-pilly',
    title: 'Fast Growing Privacy Hedges: Lilly Pilly Guide',
    description: 'Discover fast-growing lilly pilly varieties for privacy screens. Learn about growth rates, spacing, and care tips for rapid hedging success in Australian gardens.',
    tags: ['privacy hedges', 'fast-growing', 'screening', 'hedging'],
    datePublished: '2025-01-06',
    dateModified: '2025-01-06',
    author: 'Lilly Pilly Guide',
    readTime: '6 min read',
    content: {
      intro: `Looking for a fast-growing privacy hedge? Lilly pillies are popular choices for Australian gardens seeking quick screening. However, actual growth rates vary significantly depending on variety, climate, soil conditions, and care. This guide provides realistic expectations for privacy hedge establishment.`,
      sections: [
        {
          heading: 'Understanding "Fast-Growing" for Lilly Pillies',
          content: `When nurseries describe lilly pillies as "fast-growing," they typically mean 0.5-1.5m per year under ideal conditions. Your actual results may vary slower. Several factors influence growth rate:

* **Variety selection**: Some varieties naturally grow faster than others
* **Site conditions**: Soil quality, drainage, and sunlight affect growth speed
* **Water availability**: Consistent moisture supports faster establishment
* **Climate**: Warmer climates generally extend the growing season
* **Planting size**: Advanced plants provide immediate height but cost more

For privacy screening, most Australian gardeners report visible results within 12-24 months when conditions are favourable, with denser screening developing over 2-5 years depending on starting size and variety.`,
        },
        {
          heading: 'Privacy Hedge Spacing Reference',
          content: `Proper spacing is critical for both growth rate and density. Plant too close, and competition may slow development. Plant too far, and gaps persist longer. Use this reference for planning:`,
          component: 'spacing-table',
        },
        {
          heading: 'Lilly Pilly Varieties for Privacy Hedges',
          content: `Different lilly pilly types suit different privacy situations. This comparison helps you match variety characteristics to your screening needs:`,
          component: 'variety-table',
        },
        {
          heading: 'Planting for Faster Privacy Establishment',
          content: `To maximise growth speed while maintaining long-term hedge health:

1. **Site preparation**: Improve soil with organic matter before planting. Well-prepared sites support faster root development.

2. **Watering**: Deep, regular watering during establishment (typically first 3-6 months) is crucial. In warmer months, this may mean 2-3 times per week depending on rainfall and soil type.

3. **Fertilising**: A slow-release fertiliser in spring and early autumn can support steady growth. Avoid over-fertilising, which can produce weak growth susceptible to pests.

4. **Mulching**: Apply organic mulch to retain moisture and regulate soil temperature. Keep mulch away from the trunk to prevent collar rot.

5. **Initial pruning**: Light formative pruning early encourages branching. However, avoid heavy pruning in the first 6-12 months as plants establish.`,
        },
        {
          heading: 'Realistic Timeframes for Privacy Screens',
          content: `Setting realistic expectations helps avoid disappointment:

* **Immediate screening**: Only achievable with advanced plants (1.5-2m+ at planting). Expect to pay premium prices.

* **1-2 years**: With proper care, plants typically put on noticeable growth. Gaps will likely remain but are reducing.

* **2-4 years**: Most hedges begin providing meaningful privacy when started with 200-300mm pots or smaller advanced sizes.

* **4-6+ years**: Well-established hedges offer dense, reliable screening.

Growth rates decline as hedges reach maturity. Your "fast-growing" hedge will eventually slow, which is normal and desirable for long-term manageability.`,
        },
        {
          heading: 'Common Pitfalls to Avoid',
          content: `Mistakes that can delay privacy hedge establishment:

* **Overcrowding**: Planting too close creates competition that may actually slow overall growth and increase pest and disease pressure.

* **Under-watering**: Insufficient water during establishment is the most common cause of poor growth and plant loss.

* **Ignoring site suitability**: Choosing a variety unsuited to your climate or soil leads to ongoing struggle regardless of care.

* **Heavy early pruning**: Removing too much foliage before plants establish reduces energy for growth and development.

* **Expecting miracles**: Even "fast-growing" plants need time. Claims of "instant hedges" usually involve advanced plants at significant cost.`,
        },
      ],
      conclusion: `Fast-growing privacy hedges with lilly pillies are achievable with realistic expectations, proper variety selection, and good establishment care. Growth rates vary by site and cultivar, but most Australian gardeners see meaningful screening development within 2-4 years with appropriate care.`,
      disclaimer: `Growth rates are estimates based on typical performance. Actual results vary by climate, soil, care, and cultivar. This is general gardening information only.`,
    },
  },
  {
    slug: 'lilly-pilly-privacy-hedge-spacing-guide',
    title: 'Lilly Pilly Privacy Hedge Spacing: Complete Guide',
    description: 'Essential spacing guide for lilly pilly privacy hedges. Learn how far apart to plant based on hedge height, variety, and desired density for effective screening.',
    tags: ['spacing', 'privacy hedges', 'planting guide', 'hedge density'],
    datePublished: '2025-01-09',
    dateModified: '2025-01-15',
    author: 'Lilly Pilly Guide',
    readTime: '5 min read',
    content: {
      intro: `Getting spacing right is crucial for a successful lilly pilly privacy hedge. Plant too close and you risk competition, poor airflow, and increased disease. Plant too far and you'll wait years for gaps to close. This guide explains how to calculate optimal spacing for your privacy screening situation.`,
      sections: [
        {
          heading: 'Why Spacing Matters for Privacy Hedges',
          content: `Proper spacing affects multiple aspects of hedge performance:

* **Growth rate**: Overcrowded plants compete for resources, potentially slowing overall development
* **Density**: Correct spacing allows branches to interlock for solid screening
* **Health**: Adequate airflow reduces fungal disease risk
* **Longevity**: Well-spaced hedges generally live longer and require less renovation
* **Maintenance**: Appropriately spaced hedges are easier to prune and maintain

The "right" spacing depends on your target hedge height, the variety's mature width, your budget, and how quickly you need results.`,
        },
        {
          heading: 'Quick Spacing Reference for Privacy Hedges',
          content: `Use this table as a starting point for planning your privacy hedge. Adjust based on your specific variety's expected mature width and site conditions:`,
          component: 'spacing-table',
        },
        {
          heading: 'Understanding the Spacing-Density-Speed Relationship',
          content: `There's an inherent trade-off between spacing, density, and speed:

* **Closer spacing (lower end of range)**: Faster fill-in, higher initial cost, potentially more competition as plants mature
* **Wider spacing (upper end of range)**: Slower fill-in, lower initial cost, more room for each plant to develop
* **Very wide spacing beyond recommendations**: May never form a solid screen, individual specimen plants instead

For privacy hedges, most Australian gardeners opt for spacing at the closer end of the recommended range. This usually means 0.8-1.2m apart for typical 1.5-2.5m privacy hedges, depending on variety.`,
        },
        {
          heading: 'Calculating Spacing for Your Situation',
          content: `To determine the best spacing for your privacy hedge:

1. **Identify your target height**: Taller screens generally tolerate wider spacing. Low privacy hedges need closer planting for density.

2. **Research your variety's mature width**: This varies significantly. Some dwarf types reach 0.5-0.8m wide, while vigorous varieties can exceed 3m. Use mature width as your minimum spacing guide.

3. **Assess your budget and timeline**: If privacy is urgent and budget allows, closer spacing with smaller plants or wider spacing with advanced plants are both valid strategies.

4. **Consider your site**: Poor soil, exposed conditions, or very hot/dry situations may benefit from slightly closer spacing to compensate for stress.

5. **Plan for airflow**: Particularly in humid areas, avoid planting so densely that airflow is completely blocked. This increases disease risk.`,
        },
        {
          heading: 'Staggered vs. Single-Row Planting',
          content: `For extra-thick privacy screens, some gardeners use staggered double-row planting:

* **Single-row**: Standard approach. Plants in one line. Requires the spacing recommendations in the table above. Easier to maintain and uses fewer plants.

* **Double-row staggered**: Two rows with plants offset. Creates dense screening faster. Uses approximately twice as many plants. Can be harder to maintain as hedge matures.

Double-row planting makes sense for:
* High-wind areas where density provides windbreak benefits
* Properties where maximum screening is critical (e.g., near busy roads)
* Situations where budget is not a constraint

For most suburban privacy situations, single-row planting at appropriate spacing is sufficient.`,
        },
        {
          heading: 'Common Spacing Mistakes',
          content: `Avoid these spacing errors that compromise long-term hedge success:

* **Ignoring mature width**: Planting based on current size rather than eventual size leads to overcrowding and competition as plants develop.

* **Uniform spacing for all situations**: Using the same spacing for a 1m hedge as a 4m screen doesn't account for different growth habits and requirements.

* **Assuming closer is always better**: Overcrowding stresses plants, reduces individual plant health, and can increase pest and disease pressure.

* **Forgetting airflow**: Particularly in humid climates, very dense planting without airflow management creates ideal conditions for fungal issues.

* **Not adjusting for site**: Challenging sites (poor soil, extreme exposure) may need adjusted spacing or improved soil preparation to support healthy growth.`,
        },
      ],
      conclusion: `Proper spacing for your lilly pilly privacy hedge balances density, growth speed, and long-term health. Use the reference table as a starting point, then adjust based on your variety's mature width and site conditions. Most privacy hedges perform well at 0.8-1.5m spacing depending on target height and variety characteristics.`,
      disclaimer: `Spacing recommendations are general guidelines. Specific variety characteristics and site conditions should inform final spacing decisions. This is general gardening information only.`,
    },
  },
  {
    slug: 'best-lilly-pilly-coastal-privacy-hedges',
    title: 'Best Lilly Pilly Varieties for Coastal Privacy Hedges',
    description: 'Discover salt and wind tolerant lilly pilly varieties for coastal privacy hedges. Learn planting strategies and care tips for seaside screening success.',
    tags: ['coastal', 'privacy hedges', 'salt tolerance', 'wind protection'],
    datePublished: '2025-01-08',
    dateModified: '2025-01-08',
    author: 'Lilly Pilly Guide',
    readTime: '7 min read',
    content: {
      intro: `Coastal Australian gardens present unique challenges for privacy hedges: salt spray, strong winds, sandy soils, and often exposed conditions. Lilly pillies can work well in coastal situations when appropriate varieties are chosen and proper establishment care is provided. This guide covers variety selection and coastal planting strategies.`,
      sections: [
        {
          heading: 'Coastal Challenges for Privacy Hedges',
          content: `Coastal sites expose plants to several stressors that inland gardens don't experience:

* **Salt spray**: Wind-carried salt can burn foliage and dessicate tissues. Severity varies by distance from ocean and prevailing wind direction.

* **Strong winds**: Constant or gale-force winds physically damage plants and increase moisture loss through leaves.

* **Sandy soils**: Coastal soils are often sandy, free-draining, and low in nutrients and organic matter.

* **Exposure**: Lack of shelter from other structures or vegetation increases all the above stressors.

Not all lilly pillies tolerate these conditions equally. Selecting appropriate varieties and providing good establishment care significantly improves success rates.`,
        },
        {
          heading: 'Salt and Wind Tolerance Explained',
          content: `Plant descriptions often mention "salt tolerant" or "wind hardy," but what does this mean in practice?

* **Salt tolerance**: Generally refers to tolerance to mild to moderate salt exposure. Very few plants tolerate direct ocean spray without any protection. Most "salt tolerant" plants are suitable for second-line planting (with some protection from frontal dunes) or properties set back from immediate surf zones.

* **Wind tolerance**: Indicates ability to withstand strong winds without excessive damage. Wind tolerance varies by wind strength, frequency, and direction. Some plants tolerate steady winds but succumb to severe gales.

For coastal privacy hedges, expect to provide some windbreak or plant in stages, starting with the most tolerant species and adding more sensitive plants as protection develops.`,
        },
        {
          heading: 'Coastal Planting Checklist',
          content: `Follow this checklist when establishing lilly pilly privacy hedges in coastal situations:`,
          component: 'coastal-checklist',
        },
        {
          heading: 'Staged Planting for Exposed Sites',
          content: `For very exposed coastal properties, consider staged planting:

**Stage 1: Initial windbreak**
* Plant the most salt and wind tolerant options first
* These may not be your final hedge plants but provide protection
* Place them on the most exposed side to create a shelter zone

**Stage 2: Main hedge planting**
* Once initial windbreak is established (typically 12-24 months), plant your main lilly pilly hedge
* The protected zone allows more varieties to succeed
* Standard hedge spacing recommendations now apply

**Stage 3: Fill-in and density**
* Add additional plants for density as the site becomes more sheltered
* This is when you can introduce less tolerant varieties if desired

This approach takes longer but significantly improves success rates in challenging coastal situations.`,
        },
        {
          heading: 'Ongoing Coastal Hedge Care',
          content: `Coastal hedges need slightly different maintenance than inland hedges:

* **Salt monitoring**: After severe storms or onshore wind events, rinse foliage with fresh water to remove salt deposits. This prevents salt burn and dessication.

* **Wind protection**: Temporary windbreak cloth or shadecloth can protect establishing hedges during severe weather events.

* **Hydration**: Coastal winds increase moisture loss. Monitor soil moisture more frequently during hot, windy weather.

* **Soil care**: Sandy soils benefit from regular organic matter addition. Annual top-dressing with compost or well-rotted manure maintains soil structure and fertility.

* **Pest vigilance**: Coastal stress can make plants more susceptible to pests like psyllid. Regular inspection allows early intervention.`,
        },
        {
          heading: 'When Coastal Hedges Struggle',
          content: `Even with good care, coastal hedges may show stress signs:

* **Salt burn**: Browning or yellowing on windward sides, particularly after severe weather. Usually manageable with fresh water rinses and time.

* **Wind pruning**: Plants naturally develop denser, shorter growth on windward sides and leggier growth on leeward sides. This is normal adaptation.

* **Slow establishment**: Coastal plants often grow slower initially as they adapt to conditions. Patience is required.

* **Increased pest pressure**: Stressed plants attract more pests. Address underlying stressors where possible.

If your coastal hedge consistently struggles despite appropriate care, reconsider variety selection or additional shelter options.`,
        },
      ],
      conclusion: `Coastal lilly pilly privacy hedges can succeed with appropriate variety selection, careful site preparation, and ongoing protection from salt and wind. Most coastal situations require some tolerance for less-than-perfect growth on exposed sides. Staged planting and temporary protection strategies improve outcomes in challenging sites.`,
      disclaimer: `Salt and wind tolerance varies by specific site conditions including distance from ocean, wind direction, and local microclimate. This is general gardening information only.`,
    },
  },
  {
    slug: 'low-maintenance-lilly-pilly-privacy-hedges',
    title: 'Low Maintenance Lilly Pilly Privacy Hedges: A Guide',
    description: 'Create low-maintenance privacy hedges with lilly pillies. Learn about variety selection, pruning schedules, and care strategies for easy privacy screening.',
    tags: ['low maintenance', 'privacy hedges', 'easy care', 'pruning'],
    datePublished: '2025-01-05',
    dateModified: '2025-01-12',
    author: 'Lilly Pilly Guide',
    readTime: '5 min read',
    content: {
      intro: `Not everyone wants a high-maintenance formal hedge requiring constant pruning. If you're seeking privacy with minimal ongoing effort, lilly pillies can still be a good choice when you select appropriate varieties and accept a more relaxed aesthetic. This guide covers low-maintenance privacy hedge strategies.`,
      sections: [
        {
          heading: 'What "Low Maintenance" Really Means',
          content: `No hedge is zero-maintenance, but some approaches require significantly less effort:

* **Low-maintenance hedges**: Typically pruned 1-2 times per year. Allow a more natural, informal shape. Focus on health rather than geometric precision.

* **High-maintenance hedges**: Pruned 3-6 times per year for formal, manicured appearance. Require consistent attention to maintain shape.

For privacy purposes, low-maintenance hedges are entirely adequate. The goal is dense foliage that blocks views and provides screening, not perfect geometric lines.`,
        },
        {
          heading: 'Variety Selection for Low Maintenance',
          content: `Some lilly pilly characteristics reduce maintenance requirements:

* **Moderate growth rate**: Very fast growers need frequent pruning. Very slow growers take long to establish. Moderately vigorous varieties strike a balance.

* **Naturally dense growth**: Varieties that branch readily maintain density with less pruning than sparse-growing types.

* **Psyllid resistance**: Pseudophacopteron pes-caprae (psyllid) causes unsightly pimples on new growth. Resistant or less susceptible varieties reduce the need for pest management.

* **Tidy growth habit**: Some varieties naturally maintain better shape than others, requiring less corrective pruning.`,
          component: 'variety-table',
        },
        {
          heading: 'Low-Maintenance Pruning Strategy',
          content: `A simple pruning schedule keeps your privacy hedge healthy with minimal effort:

**Annual prune (late winter to early spring in most Australian climates):**
* Remove any dead, damaged, or diseased wood
* Reduce height by 10-20% if plants are outgrowing their space
* Thin any congested areas to improve airflow
* Shape lightly for appearance (optional)

**Mid-season tidy (optional, summer to early autumn):**
* Light trim to maintain shape if desired
* Skip if hedge looks neat and growth is moderate

**Key low-maintenance principles:**
* Don't aim for perfection. Slight irregularities are acceptable.
* Prune for health and containment, not geometric precision.
* Address issues when small rather than letting problems develop.
* Accept that a relaxed, natural look requires less intervention than a formal hedge.`,
        },
        {
          heading: 'Design Choices That Reduce Maintenance',
          content: `Some design decisions from the start reduce ongoing workload:

* **Allow space**: Don't plant too close to fences, paths, or structures. Overcrowded hedges require more pruning to keep contained.

* **Select appropriate height**: Choose varieties that naturally reach your target height rather than constantly fighting to keep tall plants short.

* **Accept mature width**: If your variety naturally reaches 2-3m wide, don't try to maintain it as a 1m hedge. This requires constant pruning and stresses plants.

* **Consider spacing**: Slightly wider spacing reduces competition and the need for frequent pruning to maintain airflow, though it extends the time to achieve solid screening.

* **Plan for access**: Leave room to access all sides of the hedge for maintenance. Hedges jammed against walls or fences are harder to care for.`,
        },
        {
          heading: 'Watering and Fertilising for Low Maintenance',
          content: `Healthy plants resist pests and diseases better, reducing intervention needs:

* **Water deeply but infrequently**: Once established, deep watering encourages deeper roots. In many Australian climates, this may mean supplementary watering only during extended dry periods.

* **Mulch consistently**: Organic mulch reduces water loss, suppresses weeds, and gradually feeds soil. Reapply annually or as it breaks down.

* **Fertilise modestly**: One or two applications of slow-release fertiliser per year (typically spring and optionally early autumn) support steady growth without promoting excessive, weak growth.

* **Monitor soil health**: Poor soil produces stressed plants that need more care. Invest in soil preparation before planting and maintain organic matter levels.`,
        },
        {
          heading: "When Low Maintenance Isn't Working",
          content: `Sometimes "low maintenance" approaches still result in problems:

* **Psyllid infestations**: Even resistant varieties can be affected in some areas. If psyllid is consistently problematic, consider alternative hedging plants suited to your region.

* **Plants outgrowing space**: If constant pruning is needed to contain growth, the variety is likely unsuitable for the space. Consider replacing with a more appropriately sized option.

* **Poor density**: If gaps persist and privacy isn&apos;t achieved after 3-5 years, the variety may be too sparse-growing for your purpose.

* **Constant health issues**: Recurring pests, diseases, or stress indicate the variety or site may be mismatched. Sometimes choosing a different plant is lower maintenance overall than persisting with a struggling one.`,
        },
      ],
      conclusion: `Low-maintenance lilly pilly privacy hedges are achievable with appropriate variety selection, realistic expectations about appearance, and a simple annual pruning routine. Focus on health and density rather than perfection, and choose varieties that suit your site and space constraints.`,
      disclaimer: `Maintenance requirements vary by climate, variety, and site conditions. This is general gardening information only.`,
    },
  },
]

/**
 * Get all blog post slugs for static generation.
 */
export function getAllBlogSlugs(): string[] {
  return blogPosts.map((post) => post.slug)
}

/**
 * Get a blog post by slug. Returns undefined if not found.
 */
export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

/**
 * Get all blog posts.
 */
export function getAllBlogPosts(): BlogPost[] {
  return blogPosts
}
