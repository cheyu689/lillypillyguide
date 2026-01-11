import GlossaryPage from '@/components/GlossaryPage'

export default function OverwateringPage() {
  return (
    <GlossaryPage
      title="Overwatering"
      definition="Overwatering occurs when plants receive more water than they can use or drain away effectively. Symptoms include yellowing leaves, root rot, and 'wet feet'. Lilly pilly prefer well-drained soil and are susceptible to root problems in waterlogged conditions."
      relatedLinks={[
        { title: 'Watering Guide', slug: 'lilly-pilly-watering-guide' },
        { title: 'How to Grow Lilly Pilly', slug: 'how-to-grow-lilly-pilly' },
      ]}
    />
  )
}

export const metadata = {
  title: 'Overwatering | Lilly Pilly Guide Glossary',
  description: 'Understanding overwatering and its effects on lilly pilly plants.',
  alternates: {
    canonical: '/glossary/overwatering',
  },
}
