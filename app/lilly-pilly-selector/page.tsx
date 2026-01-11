import ComingSoonPage from '@/components/ComingSoonPage'

export default function Page() {
  return (
    <ComingSoonPage
      title="Lilly Pilly Selector Tool"
      description="Find the right lilly pilly variety for your garden — answer a few questions about space, climate, and goals."
      slug="lilly-pilly-selector"
    />
  )
}

export const metadata = {
  title: 'Lilly Pilly Selector | Lilly Pilly Guide',
  description: 'Find the right lilly pilly variety for your garden — answer a few questions about space, climate, and goals.',
  alternates: {
    canonical: '/lilly-pilly-selector',
  },
}
