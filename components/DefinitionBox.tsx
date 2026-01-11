export default function DefinitionBox({
  otherNames,
  bestUses,
  nativeRegion,
}: {
  otherNames?: string[]
  bestUses?: string[]
  nativeRegion?: string
}) {
  return (
    <div className="section-container bg-gray-50 border-y border-gray-200">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Definition</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h3 className="font-medium text-gray-900 mb-2">What it is</h3>
            <p className="text-gray-700">
              Lilly pilly refers to several Australian native plant species from the{' '}
              <em>Syzygium</em>, <em>Waterhousea</em>, and <em>Acmena</em> genera. These evergreen
              shrubs and trees are widely grown for hedges, screens, and ornamental features.
            </p>
          </div>

          <div>
            <h3 className="font-medium text-gray-900 mb-2">Spelling note</h3>
            <p className="text-gray-700">
              Some people spell it differently. This site uses {'"'}lilly pilly{'"'} consistently.
            </p>
          </div>

          {bestUses && bestUses.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Best uses</h3>
              <ul className="text-gray-700 space-y-1">
                {bestUses.map((use, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-primary-600 mr-2">•</span>
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3 className="font-medium text-gray-900 mb-2">Native region & habitat</h3>
            <p className="text-gray-700">
              {nativeRegion ||
                'Native to Australia, found in rainforests, coastal areas, and moist gullies along the east coast.'}
            </p>
          </div>

          {otherNames && otherNames.length > 0 && (
            <div className="md:col-span-2">
              <h3 className="font-medium text-gray-900 mb-2">Other common names</h3>
              <p className="text-gray-700">{otherNames.join(', ')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
