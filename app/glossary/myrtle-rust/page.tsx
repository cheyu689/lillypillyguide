import GlossaryPage from '@/components/GlossaryPage'

export default function MyrtleRustPage() {
  return (
    <GlossaryPage
      title="Myrtle Rust"
      definition="Myrtle rust (Austropuccinia psidii) is a fungal disease affecting plants in the Myrtaceae family, including lilly pilly. It causes yellow-orange pustules on new growth, leaves, and fruit, and can lead to defoliation and dieback in severe cases."
      relatedLinks={[
        { title: 'Pests & Diseases Guide', slug: 'lilly-pilly-pests-diseases' },
        { title: 'Myrtle Rust in Australia', slug: 'lilly-pilly-myrtle-rust-australia' },
      ]}
    />
  )
}

export const metadata = {
  title: 'Myrtle Rust | Lilly Pilly Guide Glossary',
  description: 'What is myrtle rust? Understanding this fungal disease on lilly pilly plants.',
  alternates: {
    canonical: '/glossary/myrtle-rust',
  },
}
