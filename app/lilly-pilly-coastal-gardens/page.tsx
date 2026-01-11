import ComingSoonPage from '@/components/ComingSoonPage'

export default function Page() {
  return (
    <ComingSoonPage
      title="Lilly Pilly for Coastal Gardens"
      description="Growing lilly pilly in coastal Australia — salt tolerance, wind protection, variety selection, and seaside care tips."
      slug="lilly-pilly-coastal-gardens"
    />
  )
}

export const metadata = {
  title: 'Lilly Pilly for Coastal Gardens | Lilly Pilly Guide',
  description: 'Growing lilly pilly in coastal Australia — salt tolerance, wind protection, variety selection, and seaside care tips.',
  alternates: {
    canonical: '/lilly-pilly-coastal-gardens',
  },
}
