export default function CheatSheets() {
  return (
    <section className="section-container" id="cheat-sheets">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Cheat Sheets</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Hedge Spacing Cheat Sheet */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">Hedge Spacing Guide</h3>
          <p className="text-sm text-gray-600 mb-4">
            Space plants according to your target hedge height. Closer spacing fills in faster.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 pr-4">Target Hedge Height</th>
                  <th className="text-left py-2">Recommended Spacing</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Low hedge (under 1m)</td>
                  <td className="py-2">0.5–0.8m apart</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Medium hedge (1–2m)</td>
                  <td className="py-2">0.8–1.2m apart</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Tall hedge (2–4m)</td>
                  <td className="py-2">1–1.5m apart</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4">Screen (4m+)</td>
                  <td className="py-2">1.5–2m apart</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            Tip: For faster fill, plant at the closer end of the range. Check your variety's expected mature width.
          </p>
        </div>

        {/* Pruning Calendar */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">Pruning Calendar</h3>
          <p className="text-sm text-gray-600 mb-4">
            Light, frequent pruning keeps hedges dense and tidy. Avoid heavy pruning in late autumn.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 pr-4">Season</th>
                  <th className="text-left py-2">What to Do</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Spring (Sept–Nov)</td>
                  <td className="py-2">Main prune after flowering; shape new growth</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Summer (Dec–Feb)</td>
                  <td className="py-2">Light trim to maintain shape; watch for psyllid</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Autumn (Mar–May)</td>
                  <td className="py-2">Gentle tidy only; avoid hard cuts</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4">Winter (Jun–Aug)</td>
                  <td className="py-2">Minimal pruning; structural cuts if needed</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            Tip: In frost-prone areas, delay heavy pruning until frost risk has passed.
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-primary-50 border border-primary-200 rounded-lg">
        <p className="text-sm text-gray-700">
          <strong>Need more detail?</strong>{' '}
          <a href="/lilly-pilly-hedge-spacing-pruning" className="text-primary-700 font-medium">
            See full hedge spacing & pruning guide →
          </a>
        </p>
      </div>
    </section>
  )
}
