import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lilly Pilly Guide: Care, Pruning, Problems & Quick Answers',
  description: 'Practical lilly pilly care guide for Australian gardeners. Learn about planting, pruning, pest control, hedge spacing, and common problems. Simple, clear advice for home gardens.',
  metadataBase: new URL('https://lillypillyguide.org'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Lilly Pilly Guide: Care, Pruning, Problems & Quick Answers',
    description: 'Practical lilly pilly care guide for Australian gardeners. Learn about planting, pruning, pest control, hedge spacing, and common problems.',
    url: 'https://lillypillyguide.org/',
    siteName: 'Lilly Pilly Guide',
    type: 'website',
    locale: 'en_AU',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lilly Pilly Guide: Care, Pruning, Problems & Quick Answers',
    description: 'Practical lilly pilly care guide for Australian gardeners. Learn about planting, pruning, pest control, hedge spacing, and common problems.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your verification codes here when needed
    // google: 'your-verification-code',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-AU">
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  )
}
