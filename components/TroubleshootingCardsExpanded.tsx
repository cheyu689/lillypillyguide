interface ProblemCard {
  title: string
  causes: string[]
  fixSteps: string[]
  escalateWhen?: string[]
}

interface TroubleshootingCardsProps {
  problems: ProblemCard[]
  pageContext: string
}

export default function TroubleshootingCardsExpanded({ problems, pageContext }: TroubleshootingCardsProps) {
  return (
    <section className="section-container">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Troubleshooting Common Problems</h2>
      <p className="text-gray-600 mb-6">
        Identify the issue, understand the likely causes, and follow the fix steps.
      </p>

      <div className="space-y-6">
        {problems.map((problem) => (
          <div key={problem.title} className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">{problem.title}</h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Problem */}
              <div className="bg-red-50 p-4 rounded-lg">
                <h4 className="font-medium text-red-900 mb-2">What you see</h4>
                <p className="text-sm text-gray-700">{problem.title}</p>
              </div>

              {/* Causes */}
              <div className="bg-amber-50 p-4 rounded-lg">
                <h4 className="font-medium text-amber-900 mb-2">Likely causes (top 3)</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  {problem.causes.map((cause, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-amber-600 mr-2 flex-shrink-0">
                        {i + 1}.
                      </span>
                      <span>{cause}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Fix steps */}
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-medium text-green-900 mb-2">Fix steps</h4>
                <ol className="text-sm text-gray-700 space-y-1">
                  {problem.fixSteps.map((step, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-green-600 mr-2 flex-shrink-0 font-medium">
                        {i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                {problem.escalateWhen && problem.escalateWhen.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-green-200">
                    <p className="text-xs text-gray-600">
                      <strong>Escalate if:</strong> {problem.escalateWhen.join(', ')}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-gray-700">
          <strong>Photo checklist:</strong> Take clear photos of the affected area, overall plant
          health, and growing conditions. This helps with diagnosis if you need to consult a local
          nursery.
        </p>
      </div>
    </section>
  )
}
