import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ProblemsFaqClient from '@/components/ProblemsFaqClient'
import { buildMetadata } from '@/lib/seo/buildMetadata'

export const metadata = buildMetadata({ path: '/problems-faq' })

const problems = [
  {
    title: 'Leaves Yellowing',
    causes: ['Nutrient deficiency (often nitrogen or iron)', 'Poor drainage or "wet feet"', 'Heat or water stress'],
    action: 'Check soil moisture, improve drainage if needed, and apply a balanced slow-release fertiliser in spring. Avoid overwatering.',
  },
  {
    title: 'Psyllid (Pimples)',
    causes: [
      'Small insect causing bubbly bumps on new leaves',
      'Most active in spring–summer',
      'Can stunt new growth',
    ],
    action: 'Promptly remove and dispose of affected growth. Encourage beneficial insects. For severe infestations, consider horticultural oil or appropriate pest control, following label instructions.',
  },
  {
    title: 'Myrtle Rust',
    causes: [
      'Fungal disease showing yellow-orange pustules',
      'Spreads in warm, humid conditions',
      'Affects new growth',
    ],
    action: `Remove affected material and dispose of it (don't compost). Avoid overhead watering. Improve airflow around plants. Note: Notify local authorities if required in your area.`,
    disclaimer: true,
  },
  {
    title: 'Root Rot',
    causes: ['Waterlogged soil', 'Poor drainage', 'Overwatering', 'Fungal infection'],
    action: 'Improve drainage immediately. Reduce watering. In severe cases, the plant may not recover. Prevention is better than cure.',
  },
  {
    title: 'Sooty Mold',
    causes: ['Black coating on leaves', 'Indicates sap-sucking insects (scale, aphids)', 'Reduced photosynthesis'],
    action: 'Treat the underlying insect problem. Wash off mould with water. Improve airflow and encourage beneficial insects.',
  },
  {
    title: 'Leaf Drop',
    causes: ['Water stress', 'Transplant shock', 'Sudden temperature changes', 'Nutrient imbalance'],
    action: 'Check watering schedule. Protect from extreme conditions. Allow time for establishment if recently planted.',
  },
]

const faqs = [
  {
    q: 'Can you eat lilly pilly fruit?',
    a: 'Yes, lilly pilly fruit is edible. The magenta to purple berries can be eaten fresh, used in jams, chutneys, or sauces. Flavour varies between varieties — some are sweet and tart, others more bland. Wash before eating.',
  },
  {
    q: 'What are the negatives of lilly pilly?',
    a: 'Common issues include susceptibility to psyllid (an insect that causes leaf pimples), myrtle rust (a fungal disease), and occasional root rot in poorly drained soils. Some varieties drop fruit that can stain paths. Fast growth means regular pruning is needed for hedges.',
  },
  {
    q: 'What is another name for lilly pilly?',
    a: 'Lilly pilly refers to several plant species in the Syzygium, Waterhousea, and Acmena genera. Common names include riberry (Syzygium luehmannii), brush cherry (Syzygium australe), and weeping lilly pilly (Waterhousea floribunda).',
  },
  {
    q: 'Are lilly pilly roots invasive?',
    a: 'Lilly pilly roots are generally not considered highly invasive compared to some other hedging plants. However, like most plants, they can affect paved surfaces if planted too close. Allow adequate space from foundations, paths, and drains — generally 1–1.5m minimum is recommended.',
  },
  {
    q: 'How often should I prune lilly pilly?',
    a: 'For hedges, prune lightly 2–3 times per year to maintain density and shape. The main prune is usually done after flowering in spring. Light, frequent trims are better than infrequent heavy cuts. Avoid heavy pruning in late autumn in frost-prone areas.',
  },
  {
    q: 'How far apart should I plant a lilly pilly hedge?',
    a: 'Spacing depends on the variety and target height. As a general guide: low hedges (under 1m) at 0.5–0.8m apart; medium hedges (1–2m) at 0.8–1.2m; tall hedges (2–4m) at 1–1.5m; screens (4m+) at 1.5–2m. Check your variety\'s mature width and adjust accordingly.',
  },
  {
    q: 'Is lilly pilly good for coastal gardens?',
    a: 'Many lilly pilly varieties tolerate coastal conditions, including wind and salt spray. They\'re popular choices for screening in seaside gardens. However, protection from severe ocean gales is still beneficial. Check variety-specific tolerance and consider additional windbreaks in exposed locations.',
  },
  {
    q: 'How fast does a lilly pilly hedge grow in Australia?',
    a: 'Growth rate varies by variety, soil, and climate, but most lilly pillies are fast to moderate growers. Expect 30–100cm per year under good conditions. Faster growth means quicker screening but more frequent pruning. Establishment care (regular watering for the first 8–12 weeks) significantly affects early growth.',
  },
  {
    q: 'What\'s the best lilly pilly for screening?',
    a: 'The "best" variety depends on your climate, space, and soil. Popular screening choices include Syzygium australe varieties (tolerant and widely available), Weeping Lilly Pilly (fast-growing, suitable for taller screens), and finer-leaf forms for formal looks. Consider mature height, psyllid resistance, and local availability.',
  },
]

export default function ProblemsFaqPage() {
  return (
    <>
      <Navbar />
      <ProblemsFaqClient problems={problems} faqs={faqs} />
      <Footer />
    </>
  )
}
