import GlossaryPage from '@/components/GlossaryPage'

export default function PsyllidPage() {
  return (
    <GlossaryPage
      title="Psyllid (Pimple Psyllid)"
      definition="Psyllids are small sap-sucking insects that affect lilly pilly and other Myrtaceae plants. The pimple psyllid (Trioza eugeniae) causes distinctive bubbly bumps or pimples on new leaves, which can distort growth and reduce the plant's aesthetic appeal."
      relatedLinks={[
        { title: 'Pests & Diseases Guide', slug: 'lilly-pilly-pests-diseases' },
        { title: 'Problem Solving Guide', slug: 'lilly-pilly-negatives-problems' },
      ]}
    />
  )
}

export const metadata = {
  title: 'Psyllid (Pimple Psyllid) | Lilly Pilly Guide Glossary',
  description: 'What is psyllid? Understanding pimple psyllid on lilly pilly plants.',
  alternates: {
    canonical: '/glossary/psyllid',
  },
}
