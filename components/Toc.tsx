interface TocSection {
  id: string
  title: string
}

interface TocProps {
  sections?: TocSection[]
}

const defaultSections: TocSection[] = [
  { id: 'what-is', title: 'What is Lilly Pilly?' },
  { id: 'varieties-uses', title: 'Varieties & Uses' },
  { id: 'care-basics', title: 'Care Basics' },
  { id: 'visual-id', title: 'Visual ID Guide' },
  { id: 'cheat-sheets', title: 'Cheat Sheets' },
  { id: 'problems-faq', title: 'Problems & FAQ' },
  { id: 'topic-clusters', title: 'More Topics' },
]

export default function Toc({ sections = defaultSections }: TocProps = {}) {
  return (
    <nav className="section-container" id="toc">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">On this page</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-sm">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="text-primary-600 hover:text-primary-700 hover:underline block py-1"
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
