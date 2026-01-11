import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Toc from '@/components/Toc'
import DefinitionBox from '@/components/DefinitionBox'
import MiniSnapshotCards from '@/components/MiniSnapshotCards'
import EdibilityStorageBox from '@/components/EdibilityStorageBox'
import PhotoChecklist from '@/components/PhotoChecklist'
import VisualIdGrid from '@/components/VisualIdGrid'
import FAQAccordion from '@/components/FAQAccordion'
import AdPlaceholder from '@/components/AdPlaceholder'
import RelatedGuidesGrid from '@/components/RelatedGuidesGrid'

const tocSections = [
  { id: 'quick-answer', title: 'Quick Answer' },
  { id: 'definition', title: 'What is Lilly Pilly Fruit?' },
  { id: 'taste-profile', title: 'Taste & Uses' },
  { id: 'varieties', title: 'Edible Varieties' },
  { id: 'safety', title: 'Safety Rules' },
  { id: 'harvest', title: 'Harvesting & Storage' },
  { id: 'visual-id', title: 'Visual ID' },
  { id: 'faq', title: 'FAQ' },
]

const customFaqs = [
  {
    q: 'Can you eat lilly pilly fruit raw?',
    a: 'Yes, lilly pilly fruit can be eaten raw. Wash thoroughly before eating. The flavour and texture vary between varieties — some are sweet and tart, others more bland or astringent. Remove any seeds before consuming.',
  },
  {
    q: 'Does lilly pilly fruit have any health benefits?',
    a: 'Lilly pilly fruit contains antioxidants and vitamin C, like many berries. This is general nutritional information, not medical advice. Always consult a qualified health professional for health-related questions.',
  },
  {
    q: 'Are all lilly pilly varieties edible?',
    a: 'Most Syzygium and Waterhousea lilly pilly varieties produce edible fruit. However, flavour and texture vary significantly. Some are more palatable than others. Always identify the variety correctly before consuming.',
  },
  {
    q: 'What does lilly pilly fruit taste like?',
    a: 'Descriptions range from tart-sweet and apple-like to mildly flavoured with a hint of clove or spice. Some varieties are quite astringent when underripe. Taste a small amount first to see if you enjoy the flavour.',
  },
  {
    q: 'When is lilly pilly fruit in season in Australia?',
    a: 'Fruit typically forms from late spring to summer, ripening through summer and into autumn in southern Australia. Timing varies by variety, location, and climate conditions.',
  },
  {
    q: 'Can you cook lilly pilly fruit?',
    a: 'Yes, lilly pilly fruit is commonly cooked into jams, chutneys, and sauces. Cooking softens the texture and can balance astringency with sugar. It pairs well with spices like cinnamon, cloves, and ginger.',
  },
  {
    q: 'Are lilly pilly berries poisonous to dogs or cats?',
    a: 'Lilly pilly fruit is not generally considered toxic to pets, but eating large quantities may cause digestive upset. This is general guidance — consult a veterinarian for pet-specific advice.',
  },
  {
    q: 'How do you know when lilly pilly fruit is ripe?',
    a: 'Ripe lilly pilly fruit is typically magenta to purple in colour and slightly soft to gentle pressure. Unripe fruit is often pink or hard. Taste test a small amount if unsure — ripe fruit is sweeter and less astringent.',
  },
  {
    q: 'Can you freeze lilly pilly fruit?',
    a: 'Yes, lilly pilly fruit freezes well. Wash and pat dry, then freeze in a single layer before transferring to a container. Frozen fruit is best used in cooked dishes like jams and sauces.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'Can You Eat Lilly Pilly Fruit?',
      description: 'Complete guide to eating lilly pilly berries — safety, taste, varieties, and culinary uses for Australian gardeners.',
      url: 'https://lillypillyguide.org/can-you-eat-lilly-pilly-fruit',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lillypillyguide.org/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Can You Eat Lilly Pilly Fruit?',
          item: 'https://lillypillyguide.org/can-you-eat-lilly-pilly-fruit',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: customFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
  ],
}

const miniSnapshotCards = [
  { icon: '✓', label: 'Edible', value: 'Yes, most varieties', tip: 'Taste varies by variety' },
  { icon: '🫐', label: 'Fruit colour', value: 'Magenta to purple', tip: 'Pink when unripe' },
  { icon: '🌱', label: 'Season', value: 'Summer to autumn', tip: 'Varies by variety' },
  { icon: '🍽️', label: 'Best uses', value: 'Jams, fresh, sauces', tip: 'Cooking balances tartness' },
]

export default function CanYouEatLillyPillyFruitPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <main className="flex-grow">
        {/* HERO */}
        <section className="bg-gradient-to-br from-purple-50 to-pink-100 border-b border-purple-200">
          <div className="section-container">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 mb-4 inline-block">
              ← Back to Lilly Pilly Guide
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Can You Eat Lilly Pilly Fruit?
            </h1>
            <p className="text-lg text-gray-700 mb-6 max-w-3xl">
              Yes, lilly pilly fruit is edible. The magenta to purple berries can be eaten fresh,
              cooked into jams and chutneys, or used in sauces. Flavour and texture vary between
              varieties — some are sweet and tart, others more bland or astringent.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
              <div className="bg-white/80 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Quick take</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Most lilly pilly varieties produce edible fruit</li>
                  <li>• Wash before eating; remove seeds</li>
                  <li>• AU scene: During heatwaves, prioritise deep watering early and check soil moisture before topping up</li>
                  <li>• Flavour ranges from tart-sweet to mild</li>
                  <li>• Popular for jams, chutneys, and sauces</li>
                </ul>
              </div>
              <div className="bg-white/80 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Edibility at a glance</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• <strong>Raw:</strong> Yes, wash thoroughly</li>
                  <li>• <strong>Cooked:</strong> Excellent for preserves</li>
                  <li>• <strong>Season:</strong> Summer to autumn (AU)</li>
                  <li>• <strong>Safety:</strong> Not poisonous, moderate intake</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* DISCLAIMER */}
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="section-container py-3">
            <p className="text-sm text-amber-800">
              <strong>Disclaimer:</strong> General information only. Not medical or nutritional
              advice. Consult qualified professionals for health-related questions.
            </p>
          </div>
        </div>

        {/* DEFINITION BOX */}
        <DefinitionBox
          otherNames={['Riberry', 'Brush cherry', 'Cherry satin']}
          bestUses={['Hedges and screens', 'Ornamental features', 'Edible fruit curiosity', 'Native gardens']}
          nativeRegion="Eastern Australia, from Queensland through New South Wales to Victoria"
        />

        {/* MINI SNAPSHOT */}
        <MiniSnapshotCards cards={miniSnapshotCards} />

        {/* TOC */}
        <Toc sections={tocSections} />

        {/* QUICK ANSWER */}
        <section className="section-container" id="quick-answer">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Answer: Yes, With Caveats</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Most lilly pilly varieties produce edible fruit. The berries are typically magenta to
              purple when ripe and can be eaten fresh or cooked. However, flavour and texture vary
              significantly between varieties.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>What to do:</strong> Identify your variety, taste a small amount first, and
              wash thoroughly before eating. For the best culinary results, most people cook the
              fruit into jams, sauces, or chutneys.
            </p>
          </div>
        </section>

        {/* TAXONOMY / NAMING */}
        <section className="section-container">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Taxonomy & Naming</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Lilly pilly refers to several species within the <em>Myrtaceae</em> family, primarily
              from the <em>Syzygium</em>, <em>Waterhousea</em>, and <em>Acmena</em> genera. The
              fruit-producing varieties most commonly grown in Australian gardens include{' '}
              <em>Syzygium luehmannii</em> (riberry), <em>Syzygium australe</em> (brush cherry), and
              their cultivated hybrids.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The name {'"'}lilly pilly{'"'} is derived from Indigenous Australian languages. Some
              people spell it differently; this site uses {'"'}lilly pilly{'"'} consistently.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg mt-4">
              <p className="text-sm text-gray-700">
                <strong>What to do:</strong> When purchasing, check the plant label for the
                botanical name — this helps with identification and understanding fruit quality.
              </p>
            </div>
          </div>
        </section>

        {/* DESCRIPTION */}
        <section className="section-container">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Fruit Description</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Lilly pilly fruit is a small, globular berry typically 10–20mm in diameter. The skin
              colour ranges from pink (unripe) to magenta, purple, or sometimes almost black when
              fully ripe. The flesh is white or cream-coloured and contains one or several small
              seeds.
            </p>
            <p className="text-gray-700 leading-relaxed">
              <strong>What to do:</strong> Harvest when fully coloured and slightly soft for the
              best flavour. Underripe fruit can be quite astringent.
            </p>
          </div>
        </section>

        {/* AD PLACEHOLDER */}
        <AdPlaceholder slot="mid-content" />

        {/* EDIBILITY MODULE */}
        <section className="section-container" id="taste-profile">
          <EdibilityStorageBox
            taste={[
              'Flavour varies: tart-sweet to mildly apple-like',
              'Some varieties have hints of clove or spice',
              'Underripe fruit can be astringent',
              'Texture is crisp when fresh, softer when cooked',
            ]}
            seasonality="Fruit typically forms from late spring. Ripening occurs through summer and into autumn in southern Australia. Timing varies by variety, location, and seasonal conditions."
            nutrition={[
              'Contains antioxidants (like many dark-coloured fruits)',
              'Source of vitamin C',
              'Low in calories',
              'General nutritional information only; not medical advice',
            ]}
            storage={[
              'Refrigerate fresh fruit for 3–7 days',
              'Freeze for longer storage (wash and pat dry first)',
              'Cooked preserves (jams/chutneys) last months when sealed',
              'Frozen fruit is best used in cooked dishes',
            ]}
            prep={[
              'Wash thoroughly before eating or cooking',
              'Remove seeds before consumption (small but hard)',
              'Leave skin on for colour and nutrients',
              'Taste test a small amount first',
            ]}
            recipes={[
              { name: 'Lilly Pilly Jam', description: 'Classic use with sugar and lemon juice' },
              { name: 'Chutney', description: 'Pairs with onions, vinegar, and spices' },
              { name: 'Sauce', description: 'Serve with meat or desserts' },
              { name: 'Fruit Leather', description: 'Puree and dry for snacks' },
              { name: 'Muffins', description: 'Fold chopped fruit into batter' },
              { name: 'Syrup', description: 'For drinks or dessert topping' },
              { name: 'Pickled', description: 'Light pickling for cheese accompaniment' },
              { name: 'Smoothies', description: 'Blend with other fruits' },
            ]}
            safetyRules={[
              'Wash fruit thoroughly before eating (remove dust, insects, residues)',
              'Eat in moderation — large amounts may cause digestive discomfort',
              'Confirm plant identification before consuming (use labelled plants)',
              'Introduce gradually if you haven\'t eaten it before',
            ]}
            misconceptions={[
              'Myth: All lilly pilly fruit tastes the same — Flavour varies significantly by variety',
              'Myth: You must cook it — Fresh eating is fine if you enjoy the flavour',
              'Myth: It\'s a superfood — It\'s a nutritious berry, not a miracle cure',
            ]}
          />
        </section>

        {/* VARIETIES */}
        <section className="section-container" id="varieties">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Edible Varieties</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Most <em>Syzygium</em> and <em>Waterhousea</em> varieties produce edible fruit.
              However, some are notably better for eating than others:
            </p>
            <ul className="text-gray-700 space-y-2 mb-4">
              <li>
                <strong>Riberry (Syzygium luehmannii):</strong> Considered one of the best for
                flavour — tart-sweet with a clove-like spice.
              </li>
              <li>
                <strong>Brush cherry (Syzygium australe):</strong> Widely grown; fruit is edible
                but flavour varies between cultivars.
              </li>
              <li>
                <strong>Weeping lilly pilly (Waterhousea floribunda):</strong> Produces edible
                fruit, though less commonly harvested for eating.
              </li>
            </ul>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>What to do:</strong> If fruit quality matters, ask your local nursery about
                the flavour profile of specific varieties. Some ornamental varieties prioritise
                foliage over fruit taste.
              </p>
            </div>
          </div>
        </section>

        {/* HARVESTING */}
        <section className="section-container" id="harvest">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Harvesting & Storage</h2>
          <div className="prose prose-gray max-w-3xl">
            <p className="text-gray-700 leading-relaxed mb-4">
              Harvest lilly pilly fruit when fully coloured and slightly soft to gentle pressure.
              Unripe pink fruit is quite astringent and less enjoyable. Fruit ripens progressively
              over several weeks, so multiple harvests may be needed.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              For the freshest eating, consume or process fruit within a few days of harvesting.
              Refrigeration extends storage to about a week. For longer-term storage, freeze or
              make preserves.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>What to do:</strong> Harvest regularly to avoid fruit drop and associated
                mess. Place a tarp or sheet under the plant during heavy fruiting periods for easier
                collection.
              </p>
            </div>
          </div>
        </section>

        {/* PHOTO CHECKLIST */}
        <PhotoChecklist
          items={[
            'Close-up of ripe fruit showing colour and size',
            'Cross-section revealing flesh and seed placement',
            'Overall plant showing fruit clusters and foliage',
            'Any signs of pest damage (psyllid bumps, fungal spots)',
          ]}
        />

        {/* VISUAL ID */}
        <VisualIdGrid />

        {/* FAQ */}
        <div id="faq">
          <FAQAccordion faqs={customFaqs} />
        </div>

        {/* AD PLACEHOLDER */}
        <AdPlaceholder slot="after-faq" />

        {/* RELATED GUIDES */}
        <RelatedGuidesGrid
          guides={[
            { title: 'Lilly Pilly Berries: Facts & Uses', slug: 'lilly-pilly-berries-facts', description: 'Detailed guide to lilly pilly fruit characteristics and culinary applications.' },
            { title: 'Best Lilly Pilly Varieties', slug: 'best-lilly-pilly-varieties', description: 'Compare varieties for fruit quality, growth, and garden uses.' },
            { title: 'How to Grow Lilly Pilly', slug: 'how-to-grow-lilly-pilly', description: 'Planting and care guide for healthy lilly pilly plants.' },
            { title: 'Lilly Pilly Negatives & Problems', slug: 'lilly-pilly-negatives-problems', description: 'Understanding potential issues before planting.' },
            { title: 'Lilly Pilly Pests & Diseases', slug: 'lilly-pilly-pests-diseases', description: 'Identification and management of common problems.' },
            { title: 'Lilly Pilly Watering Guide', slug: 'lilly-pilly-watering-guide', description: 'How much and how often to water for healthy growth.' },
          ]}
        />
      </main>

      <Footer />
    </>
  )
}

export const metadata = {
  title: 'Can You Eat Lilly Pilly Fruit? | Safety, Taste & Uses',
  description: 'Complete guide to eating lilly pilly berries — safety, taste, varieties, seasonality, and culinary uses for Australian gardeners.',
  alternates: { canonical: '/can-you-eat-lilly-pilly-fruit' },
}
