import GlossaryPage from '@/components/GlossaryPage'

export default function HedgeSpacingPage() {
  return (
    <GlossaryPage
      title="Hedge Spacing"
      definition="Hedge spacing refers to the distance between individual plants when creating a hedge or screen. Proper spacing allows plants to grow together while maintaining airflow and health. Spacing depends on the target hedge height and variety's mature width."
      relatedLinks={[
        { title: 'Hedge Spacing & Pruning Guide', slug: 'lilly-pilly-hedge-spacing-pruning' },
        { title: 'Best Lilly Pilly Varieties', slug: 'best-lilly-pilly-varieties' },
      ]}
    />
  )
}

export const metadata = {
  title: 'Hedge Spacing | Lilly Pilly Guide Glossary',
  description: 'Understanding hedge spacing for lilly pilly hedges and screens.',
  alternates: {
    canonical: '/glossary/hedge-spacing',
  },
}
