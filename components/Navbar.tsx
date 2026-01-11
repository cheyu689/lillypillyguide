'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/varieties', label: 'Varieties' },
  { href: '/care-guide', label: 'Care Guide' },
  { href: '/problems-faq', label: 'Problems & FAQ' },
  { href: '/blog', label: 'Blog' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 no-print">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-semibold text-primary-700 hover:text-primary-800 no-underline">
            Lilly Pilly Guide
          </Link>
          <div className="hidden md:flex space-x-6 text-sm">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`no-underline ${
                    isActive
                      ? 'text-primary-700 font-medium'
                      : 'text-gray-600 hover:text-primary-600'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>
        </div>
      </nav>
    </header>
  )
}
