interface ContrastItem {
  healthy: string
  issue: string
  label: string
}

export default function ContrastImages({ items }: { items: ContrastItem[] }) {
  return (
    <section className="section-container">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Compare: Healthy vs Issue</h2>
      <p className="text-gray-600 mb-6">
        Visual comparison helps identify problems early.
      </p>

      <div className="space-y-6">
        {items.map((item, i) => (
          <div key={i} className="card">
            <h3 className="font-medium text-gray-900 mb-4">{item.label}</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Healthy */}
              <div className="border-2 border-green-200 rounded-lg overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                  <span className="text-5xl" aria-hidden="true">
                    🌿
                  </span>
                </div>
                <div className="p-4 bg-green-50">
                  <p className="text-sm font-medium text-green-900 mb-1">Healthy</p>
                  <p className="text-xs text-gray-700">{item.healthy}</p>
                </div>
              </div>

              {/* Issue */}
              <div className="border-2 border-red-200 rounded-lg overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
                  <span className="text-5xl" aria-hidden="true">
                    ⚠️
                  </span>
                </div>
                <div className="p-4 bg-red-50">
                  <p className="text-sm font-medium text-red-900 mb-1">Issue</p>
                  <p className="text-xs text-gray-700">{item.issue}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 mt-6 text-center">
        Images are representative. Always consult a local expert for confirmation.
      </p>
    </section>
  )
}
