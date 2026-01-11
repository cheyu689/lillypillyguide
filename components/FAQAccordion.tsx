'use client'

import { useState } from 'react'

interface FAQ {
  q: string
  a: string
}

interface FAQAccordionProps {
  faqs?: FAQ[]
  title?: string
  description?: string
}

const defaultFaqs: FAQ[] = [
  {
    q: 'Can you eat lilly pilly fruit?',
    a: 'Yes, lilly pilly fruit is edible. The magenta to purple berries can be eaten fresh, used in jams, chutneys, or sauces. flavour varies between varieties — some are sweet and tart, others more bland. Wash before eating.',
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

export default function FAQAccordion({
  faqs = defaultFaqs,
  title = 'Frequently Asked Questions',
  description = 'Quick answers to common lilly pilly questions',
}: FAQAccordionProps = {}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="section-container" id="problems-faq">
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">{title}</h2>
      <p className="text-gray-600 mb-6">{description}</p>

      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full text-left px-5 py-4 bg-white hover:bg-gray-50 transition-colors flex justify-between items-center"
              aria-expanded={openIndex === index}
            >
              <span className="font-medium text-gray-900 pr-4">{faq.q}</span>
              <span
                className={`flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full border-2 transition-colors ${
                  openIndex === index
                    ? 'border-primary-500 bg-primary-500 text-white'
                    : 'border-gray-300 text-gray-500'
                }`}
                aria-hidden="true"
              >
                {openIndex === index ? '−' : '+'}
              </span>
            </button>
            {openIndex === index && (
              <div className="px-5 py-4 bg-gray-50 border-t border-gray-100">
                <p className="text-gray-700 leading-relaxed">{faq.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
