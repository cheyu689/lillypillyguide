const problems = [
  {
    title: 'Leaves Yellowing',
    causes: [
      'Nutrient deficiency (often nitrogen or iron)',
      'Poor drainage or "wet feet"',
      'Heat or water stress',
    ],
    action: 'Check soil moisture, improve drainage if needed, and apply a balanced slow-release fertiliser in spring. Avoid overwatering.',
  },
  {
    title: 'Psyllid (Pimples)',
    causes: [
      'Small insect causing bubbly bumps on new leaves',
      'Most active in spring–summer',
      'Can stunt new growth',
    ],
    action: 'Promptly remove and dispose of affected growth. Encourage beneficial insects. For severe infestations, consider horticultural oil or appropriate pest control, following label instructions.',
  },
  {
    title: 'Myrtle Rust',
    causes: [
      'Fungal disease showing yellow-orange pustules',
      'Spreads in warm, humid conditions',
      'Affects new growth',
    ],
    action: `Remove affected material and dispose of it (don't compost). Avoid overhead watering. Improve airflow around plants. Note: Notify local authorities if required in your area.`,
    disclaimer: true,
  },
]

export default function TroubleshootingCards() {
  return (
    <section className="section-container">
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">Common Problems</h2>
      <p className="text-gray-600 mb-6">Quick reference for the most frequently seen issues</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {problems.map((problem) => (
          <div key={problem.title} className="card">
            <h3 className="font-semibold text-gray-900 mb-3">{problem.title}</h3>
            <ul className="text-sm text-gray-600 space-y-1 mb-3">
              {problem.causes.map((cause, i) => (
                <li key={i} className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded border-l-4 border-primary-500">
              <strong>What to do:</strong> {problem.action}
            </p>
            {problem.disclaimer && (
              <p className="text-xs text-gray-500 mt-3 italic">
                This is general guidance only. Check with your local nursery or agriculture department for region-specific advice.
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="p-4 bg-primary-50 border border-primary-200 rounded-lg">
        <p className="text-sm text-gray-700">
          <strong>Need more detail?</strong>{' '}
          <a href="/lilly-pilly-pests-diseases" className="text-primary-700 font-medium">
            See full pests & diseases guide →
          </a>
        </p>
      </div>
    </section>
  )
}
