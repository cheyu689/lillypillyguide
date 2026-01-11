import GlossaryPage from '@/components/GlossaryPage'

export default function PruningPage() {
  return (
    <GlossaryPage
      title="Pruning"
      definition="Pruning is the practice of removing specific parts of a plant (branches, buds, or roots) to improve health, control growth, or shape the plant. For lilly pilly hedges, regular light pruning maintains density and formal appearance."
      relatedLinks={[
        { title: 'Pruning Calendar', slug: 'lilly-pilly-pruning-calendar' },
        { title: 'Hedge Spacing & Pruning', slug: 'lilly-pilly-hedge-spacing-pruning' },
      ]}
    />
  )
}

export const metadata = {
  title: 'Pruning | Lilly Pilly Guide Glossary',
  description: 'Understanding pruning for lilly pilly plants and hedges.',
  alternates: {
    canonical: '/glossary/pruning',
  },
}
