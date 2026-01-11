import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">About</h3>
            <p className="text-gray-600">
              Practical lilly pilly care information for Australian home gardeners.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#care-basics" className="text-gray-600 hover:text-primary-600">
                  Care Basics
                </Link>
              </li>
              <li>
                <Link href="#problems-faq" className="text-gray-600 hover:text-primary-600">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#topic-clusters" className="text-gray-600 hover:text-primary-600">
                  All Topics
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/disclaimer" className="text-gray-600 hover:text-primary-600">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-600 hover:text-primary-600">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a href="mailto:hello@lillypillyguide.org" className="text-gray-600 hover:text-primary-600">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-200 text-xs text-gray-500">
          <p className="mb-2">
            <strong>Disclaimer:</strong> General gardening information only. This site does not provide professional advice.
          </p>
          <p>&copy; {new Date().getFullYear()} Lilly Pilly Guide. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
