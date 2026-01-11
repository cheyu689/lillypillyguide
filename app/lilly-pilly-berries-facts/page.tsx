import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Toc from '@/components/Toc'
import EdibilityStorageBox from '@/components/EdibilityStorageBox'
import FAQAccordion from '@/components/FAQAccordion'
import AdPlaceholder from '@/components/AdPlaceholder'
import RelatedGuidesGrid from '@/components/RelatedGuidesGrid'

const tocSections = [{ id: 'quick-answer', title: 'Quick Answer' }, { id: 'facts', title: 'Facts & Nutrition' }, { id: 'uses', title: 'Uses & Recipes' }, { id: 'varieties', title: 'Varieties' }, { id: 'faq', title: 'FAQ' }]
const customFaqs = [
  { q: 'What do lilly pilly berries taste like?', a: 'Flavour varies by variety. Generally tart-sweet with some astringency when underripe. Riberry has a clove-like spice note. Texture is crisp when fresh, softer when cooked.' },
  { q: 'Are lilly pilly berries good for you?', a: 'Like many berries, they contain antioxidants and vitamin C. This is general nutritional information, not medical advice.' },
  { q: 'When do lilly pilly berries ripen?', a: 'Fruit forms from late spring, ripening through summer into autumn in southern Australia. Timing varies by variety and location.' },
  { q: 'How do you use lilly pilly berries?', a: 'Common uses include jam, chutney, sauce, syrups, and baking. They can be eaten fresh, though cooking balances tartness. Also used in beverages and preserves.' },
  { q: 'Which lilly pilly has the best fruit?', a: 'Riberry (Syzygium luehmannii) is widely considered the best for eating — sweet-tart with aromatic spice notes. Syzygium australe fruit is edible but more variable.' },
  { q: 'Can you freeze lilly pilly berries?', a: 'Yes, wash and pat dry, then freeze in a single layer before transferring to a container. Use frozen fruit in cooked dishes like jams and sauces.' },
  { q: 'Do birds eat lilly pilly berries?', a: 'Yes, many native birds enjoy lilly pilly fruit. This can be a benefit for wildlife gardens but may reduce your harvest.' },
  { q: 'How long do lilly pilly berries last?', a: 'Fresh berries last 3–7 days refrigerated. Frozen, they last several months. Cooked preserves last months when sealed and stored correctly.' },
]
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', name: 'Lilly Pilly Berries: Facts & Uses', description: 'All about lilly pilly fruit.', url: 'https://lillypillyguide.org/lilly-pilly-berries-facts' },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lillypillyguide.org/' }, { '@type': 'ListItem', position: 2, name: 'Lilly Pilly Berries: Facts & Uses', item: 'https://lillypillyguide.org/lilly-pilly-berries-facts' }] },
    { '@type': 'FAQPage', mainEntity: customFaqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) },
  ],
}
export default function BerriesFactsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="flex-grow">
        <section className="bg-gradient-to-br from-purple-50 to-pink-100 border-b border-purple-200">
          <div className="section-container">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 mb-4 inline-block">← Back to Lilly Pilly Guide</Link>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Lilly Pilly Berries: Facts & Uses</h1>
            <p className="text-lg text-gray-700 mb-6 max-w-3xl">All about lilly pilly fruit — nutritional facts, culinary uses, recipes, and how different varieties compare for eating and cooking.</p>
            <div className="bg-white/80 rounded-lg p-4 max-w-3xl">
              <h3 className="font-semibold text-gray-900 mb-2">Quick take</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Edible berries, magenta to purple when ripe</li>
                <li>• Tart-sweet flavour, varies by variety</li>
                <li>• AU scene: If watering restrictions apply, check your local council and adjust irrigation timing rather than watering little and often</li>
                <li>• Popular for jams, chutneys, and sauces</li>
                <li>• Riberry is considered the best for eating</li>
              </ul>
            </div>
          </div>
        </section>
        <Toc sections={tocSections} />
        <section className="section-container" id="quick-answer">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Answer: Versatile Native Fruit</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">Lilly pilly berries are edible, versatile fruits that ripen from summer to autumn. They range from tart-sweet to mildly flavoured depending on variety. Popular uses include jams, chutneys, sauces, and fresh eating. Riberry (Syzygium luehmannii) is considered the superior variety for flavour.</p>
            <p className="text-gray-700 leading-relaxed"><strong>What to do:</strong> Harvest when fully coloured and slightly soft. Taste-test to check flavour. Use fresh or preserve by freezing or cooking into jams and sauces.</p>
          </div>
        </section>
        <EdibilityStorageBox taste={['Tart-sweet with clove-like spice (Riberry)', 'Milder flavour in other varieties', 'Crisp when fresh, softer when cooked', 'Can be astringent when underripe']} seasonality="Fruit forms from late spring. Ripening occurs through summer into autumn in southern Australia. Timing varies by variety, location, and seasonal conditions." nutrition={['Antioxidants (like many dark berries)', 'Vitamin C', 'Low in calories', 'General nutrition information only']} storage={['Refrigerate fresh: 3–7 days', 'Freeze for months', 'Cooked preserves last months when sealed', 'Frozen best for cooked dishes']} prep={['Wash thoroughly', 'Remove small seeds', 'Leave skin on for colour', 'Taste test first']} recipes={[{ name: 'Lilly Pilly Jam', description: 'Classic with sugar and lemon' }, { name: 'Spiced Chutney', description: 'Pairs with onions and vinegar' }, { name: 'Coulis/Sauce', description: 'Serve with desserts or meat' }, { name: 'Fruit Leather', description: 'Puree and dry' }, { name: 'Muffins', description: 'Fold chopped fruit into batter' }, { name: 'Syrup', description: 'For drinks and desserts' }, { name: 'Pickled Berries', description: 'Light pickling for cheese' }, { name: 'Smoothie Add-in', description: 'Blend with other fruits' }]} safetyRules={['Wash thoroughly before eating', 'Eat in moderation', 'Confirm plant identification', 'Introduce gradually']} misconceptions={['Myth: All taste the same — Flavour varies significantly', 'Myth: Must be cooked — Fresh eating is fine', 'Myth: Superfood — Nutritious but not a miracle cure']} />
        <AdPlaceholder slot="mid-content" />
        <section className="section-container" id="varieties">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Varieties for Fruit</h2>
          <div className="prose prose-gray max-w-3xl">
            <ul className="text-gray-700 space-y-2">
              <li><strong>Riberry (Syzygium luehmannii):</strong> Best flavour — tart-sweet with aromatic clove spice.</li>
              <li><strong>Brush cherry (Syzygium australe):</strong> Edible but flavour varies; some cultivars better than others.</li>
              <li><strong>Weeping lilly pilly (Waterhousea floribunda):</strong> Edible but less commonly harvested.</li>
            </ul>
          </div>
        </section>
        <div id="faq"><FAQAccordion faqs={customFaqs} /></div>
        <AdPlaceholder slot="after-faq" />
        <RelatedGuidesGrid guides={[{ title: 'Can You Eat Lilly Pilly Fruit?', slug: 'can-you-eat-lilly-pilly-fruit', description: 'Safety and edibility guide.' }, { title: 'Best Lilly Pilly Varieties', slug: 'best-lilly-pilly-varieties', description: 'Compare fruiting varieties.' }, { title: 'How to Grow Lilly Pilly', slug: 'how-to-grow-lilly-pilly', description: 'Growing your own fruit.' }, { title: 'Lilly Pilly Negatives & Problems', slug: 'lilly-pilly-negatives-problems', description: 'Fruit drop considerations.' }, { title: 'Lilly Pilly Watering Guide', slug: 'lilly-pilly-watering-guide', description: 'Watering for fruit production.' }, { title: 'Lilly Pilly Pests & Diseases', slug: 'lilly-pilly-pests-diseases', description: 'Protecting your fruit harvest.' }]} />
      </main>
      <Footer />
    </>
  )
}
export const metadata = { title: 'Lilly Pilly Berries: Facts & Uses | Nutrition & Recipes', description: 'All about lilly pilly fruit — nutritional facts, culinary uses, recipes, and variety differences for Australian gardeners.', alternates: { canonical: '/lilly-pilly-berries-facts' }, }
