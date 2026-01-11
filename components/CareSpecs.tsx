interface CareSpec {
  label: string
  value: string
  detail: string
}

export default function CareSpecs({ specs }: { specs: CareSpec[] }) {
  return (
    <section className="section-container">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Care Specifications</h2>
      <p className="text-gray-600 mb-6">
        Quick reference for the essential care requirements of lilly pilly.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {specs.map((spec) => (
          <div key={spec.label} className="card">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-medium text-gray-900">{spec.label}</h3>
              <div className="text-2xl" aria-hidden="true">
                {spec.label === 'Light' && '☀️'}
                {spec.label === 'Soil' && '🌱'}
                {spec.label === 'Water' && '💧'}
                {spec.label === 'Growth' && '📏'}
                {spec.label === 'Size' && '🌳'}
                {spec.label === 'Pruning' && '✂️'}
                {spec.label === 'Hedge use' && '🏡'}
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-2">{spec.value}</p>
            <p className="text-xs text-gray-600 bg-gray-50 px-3 py-2 rounded">
              {spec.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
