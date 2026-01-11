interface BeforeAfterItem {
  before: string
  after: string
  timeframe: string
}

export default function BeforeAfterGuidance({ items }: { items: BeforeAfterItem[] }) {
  return (
    <section className="section-container">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">What to Expect: Before & After</h2>
      <p className="text-gray-600 mb-6">
        Understanding the timeline helps set realistic expectations for improvement.
      </p>

      <div className="space-y-4">
        {items.map((item, i) => (
          <div key={i} className="card">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-red-50 p-4 rounded-lg">
                <h4 className="font-medium text-red-900 mb-2 text-sm">Before</h4>
                <p className="text-sm text-gray-700">{item.before}</p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-medium text-green-900 mb-2 text-sm">After</h4>
                <p className="text-sm text-gray-700">{item.after}</p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg flex flex-col justify-center">
                <h4 className="font-medium text-blue-900 mb-1 text-sm">Timeframe</h4>
                <p className="text-sm text-gray-700 font-medium">{item.timeframe}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-amber-50 border-l-4 border-amber-400">
        <p className="text-sm text-gray-700">
          <strong>Note:</strong> Results vary based on variety, climate, soil, and care. These are
          general guidelines — your timeline may differ.
        </p>
      </div>
    </section>
  )
}
