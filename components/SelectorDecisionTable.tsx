interface GoalOption {
  goal: string
  recommended: string
  alternative?: string
}

export default function SelectorDecisionTable({ options }: { options: GoalOption[] }) {
  return (
    <section className="section-container">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Find Your Match</h2>
      <p className="text-gray-600 mb-6">
        Match your gardening goal to the right lilly pilly approach or variety.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 rounded-lg overflow-hidden text-sm">
          <thead className="bg-primary-50">
            <tr>
              <th className="text-left px-4 py-3 font-semibold text-primary-900 border-b border-gray-200">
                Your Goal
              </th>
              <th className="text-left px-4 py-3 font-semibold text-primary-900 border-b border-gray-200">
                Recommended Approach/Variety
              </th>
              {options.some((o) => o.alternative) && (
                <th className="text-left px-4 py-3 font-semibold text-primary-900 border-b border-gray-200">
                  Alternative
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {options.map((option, i) => (
              <tr
                key={option.goal}
                className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="px-4 py-3 font-medium border-b border-gray-200">{option.goal}</td>
                <td className="px-4 py-3 border-b border-gray-200">
                  <span className="text-green-700">{option.recommended}</span>
                </td>
                {options.some((o) => o.alternative) && (
                  <td className="px-4 py-3 border-b border-gray-200 text-gray-600">
                    {option.alternative || '—'}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-gray-700">
          <strong>Not sure?</strong>{' '}
          <a href="/lilly-pilly-selector" className="text-primary-700 font-medium hover:underline">
            Try the full Lilly Pilly Selector tool →
          </a>
        </p>
      </div>
    </section>
  )
}
