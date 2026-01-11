import ComingSoonPage from '@/components/ComingSoonPage'

export default function Page() {
  return (
    <ComingSoonPage
      title="Myrtle Rust in Australia"
      description="Understanding myrtle rust on lilly pilly — identification, reporting requirements, and management for Australian gardeners."
      slug="lilly-pilly-myrtle-rust-australia"
    />
  )
}

export const metadata = {
  title: 'Myrtle Rust in Australia | Lilly Pilly Guide',
  description: 'Understanding myrtle rust on lilly pilly — identification, reporting requirements, and management for Australian gardeners.',
  alternates: {
    canonical: '/lilly-pilly-myrtle-rust-australia',
  },
}
