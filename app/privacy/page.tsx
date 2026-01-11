import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <div className="section-container">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Privacy Policy</h1>

          <div className="prose prose-gray max-w-3xl">
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Last Updated</h2>
              <p className="text-gray-700">{new Date().toLocaleDateString('en-AU', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Information We Collect</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Lilly Pilly Guide is a static, information-only website. We do not collect personal
                information through forms, accounts, or user tracking beyond standard web analytics.
              </p>
              <h3 className="text-lg font-medium text-gray-900 mb-2 mt-4">Automatically Collected Information</h3>
              <p className="text-gray-700 leading-relaxed">
                Like most websites, our servers may automatically collect standard technical information
                such as:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mt-3">
                <li>IP address (anonymised where possible)</li>
                <li>Browser type and version</li>
                <li>Operating system</li>
                <li>Referring website</li>
                <li>Pages viewed and time spent on pages</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Cookies and Tracking</h2>
              <p className="text-gray-700 leading-relaxed">
                This site may use cookies for basic functionality and analytics. Cookies are small
                text files stored on your device that help us understand how the site is being used.
                You can manage cookie preferences through your browser settings.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Third-Party Services</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                This site may use third-party services including:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Google AdSense for displaying advertisements</li>
                <li>Google Analytics for website analytics</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-3">
                These services may collect information according to their own privacy policies. We do
                not control the data practices of these third parties.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Advertising</h2>
              <p className="text-gray-700 leading-relaxed">
                This site uses Google AdSense to display advertisements. Google may use cookies to serve
                ads based on your prior visits to this website or other websites. You can opt out of
                personalised advertising by visiting Google&apos;s Ads Settings or the Network
                Advertising Initiative opt-out page.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Data Storage and Security</h2>
              <p className="text-gray-700 leading-relaxed">
                We implement appropriate technical measures to protect data. However, no method of
                transmission over the internet is completely secure. While we strive to protect your
                privacy, we cannot guarantee absolute security.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Children&apos;s Privacy</h2>
              <p className="text-gray-700 leading-relaxed">
                This website is not directed to children under 16. We do not knowingly collect personal
                information from children under 16. If you are a parent or guardian and believe your
                child has provided us with personal information, please contact us.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Your Rights</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Under Australian privacy law, you may have rights to:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Access certain information we hold about you</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of personal information (where applicable)</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-3">
                To exercise these rights, please contact us using the details below.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Contact</h2>
              <p className="text-gray-700 leading-relaxed">
                For privacy-related inquiries, please contact us at{' '}
                <a href="mailto:hello@lillypillyguide.org" className="text-primary-600 hover:underline">
                  hello@lillypillyguide.org
                </a>
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Changes to This Policy</h2>
              <p className="text-gray-700 leading-relaxed">
                We may update this privacy policy from time to time. Significant changes will be
                indicated on this page. Your continued use of the website after changes constitutes
                acceptance of the updated policy.
              </p>
            </section>
          </div>

          <div className="mt-12">
            <Link
              href="/"
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
            >
              ← Back to Lilly Pilly Guide
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export const metadata = {
  title: 'Privacy Policy | Lilly Pilly Guide',
  description: 'Privacy Policy for Lilly Pilly Guide.',
  alternates: {
    canonical: '/privacy',
  },
}
