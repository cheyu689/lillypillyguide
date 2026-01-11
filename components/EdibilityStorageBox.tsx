interface Recipe {
  name: string
  description: string
}

export default function EdibilityStorageBox({
  taste,
  seasonality,
  nutrition,
  storage,
  prep,
  recipes,
  safetyRules,
  misconceptions,
}: {
  taste: string[]
  seasonality: string
  nutrition: string[]
  storage: string[]
  prep: string[]
  recipes: Recipe[]
  safetyRules: string[]
  misconceptions: string[]
}) {
  return (
    <section className="section-container">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Edibility, Taste & Uses</h2>

      {/* Taste Profile */}
      <div className="card mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">Taste & Texture</h3>
        <ul className="text-sm text-gray-700 space-y-2">
          {taste.map((item, i) => (
            <li key={i} className="flex items-start">
              <span className="text-primary-600 mr-2">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Seasonality & Availability */}
      <div className="card mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">Seasonality (Australia)</h3>
        <p className="text-sm text-gray-700 mb-2">{seasonality}</p>
        <p className="text-xs text-gray-500">
          Timing varies by variety and location. These are general guidelines for southern
          hemisphere growing conditions.
        </p>
      </div>

      {/* Nutrition Highlights */}
      <div className="card mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">Nutrition Highlights</h3>
        <p className="text-sm text-gray-600 mb-3">
          General information only. Not medical advice.
        </p>
        <ul className="text-sm text-gray-700 space-y-1">
          {nutrition.map((item, i) => (
            <li key={i} className="flex items-start">
              <span className="text-primary-600 mr-2">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Storage & Preparation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-3">Storage</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            {storage.map((item, i) => (
              <li key={i} className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-3">Preparation</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            {prep.map((item, i) => (
              <li key={i} className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recipe Ideas */}
      <div className="card mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">Recipe Ideas</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {recipes.map((recipe, i) => (
            <div key={i} className="flex items-start space-x-2">
              <span className="text-primary-600 flex-shrink-0">•</span>
              <div>
                <p className="text-sm font-medium text-gray-900">{recipe.name}</p>
                <p className="text-xs text-gray-600">{recipe.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Safety Rules */}
      <div className="card bg-amber-50 border-amber-200 mb-6">
        <h3 className="font-semibold text-amber-900 mb-3">3 Safety Rules</h3>
        <ol className="text-sm text-amber-900 space-y-2">
          {safetyRules.map((rule, i) => (
            <li key={i}>
              <span className="font-medium">{i + 1}. </span>
              {rule}
            </li>
          ))}
        </ol>
      </div>

      {/* Common Misconceptions */}
      <div className="card bg-gray-50">
        <h3 className="font-semibold text-gray-900 mb-3">Common Misconceptions</h3>
        <ul className="text-sm text-gray-700 space-y-2">
          {misconceptions.map((misconception, i) => (
            <li key={i} className="flex items-start">
              <span className="text-red-600 mr-2">✗</span>
              <span>{misconception}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
