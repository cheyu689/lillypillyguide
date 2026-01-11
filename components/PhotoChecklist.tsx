export default function PhotoChecklist({ items }: { items: string[] }) {
  return (
    <div className="section-container">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Photo Checklist for Identification</h2>
      <p className="text-gray-600 mb-4">
        When documenting problems or seeking help, clear photos help with accurate diagnosis.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item, i) => (
          <div key={i} className="card flex items-start space-x-3">
            <div className="flex-shrink-0 w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-semibold text-sm">
              {i + 1}
            </div>
            <div>
              <p className="text-sm text-gray-700">{item}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gray-50 border-l-4 border-gray-400">
        <p className="text-sm text-gray-700">
          <strong>Tip:</strong> Take photos in good light, include a reference object for scale
          where relevant, and capture both close-ups and wider context shots.
        </p>
      </div>
    </div>
  )
}
