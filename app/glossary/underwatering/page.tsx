import GlossaryPage from '@/components/GlossaryPage'

export default function UnderwateringPage() {
  return (
    <GlossaryPage
      title="Underwatering"
      definition="Underwatering occurs when plants don't receive enough water for healthy growth. Symptoms include wilting, leaf curl, browning leaf edges, and leaf drop. During establishment and heatwaves, lilly pilly require consistent watering to thrive."
      relatedLinks={[
        { title: 'Watering Guide', slug: 'lilly-pilly-watering-guide' },
        { title: 'How to Grow Lilly Pilly', slug: 'how-to-grow-lilly-pilly' },
      ]}
    />
  )
}

export const metadata = {
  title: 'Underwatering | Lilly Pilly Guide Glossary',
  description: 'Understanding underwatering and its effects on lilly pilly plants.',
  alternates: {
    canonical: '/glossary/underwatering',
  },
}
