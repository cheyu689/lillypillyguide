/**
 * VarietyComparisonTable - Reusable variety comparison table for blog posts.
 *
 * Compares lilly pilly types for privacy hedge suitability. Includes type,
 * best uses, size ranges, growth rates, pruning tolerance, and coastal tolerance.
 * Also includes decision mini-flow bullets for variety selection.
 */

export interface VarietyComparisonRow {
  type: string
  bestFor: string
  sizeRange: string
  growthRate: string
  pruningTolerance: string
  coastalTolerance: string
}

const varietyData: VarietyComparisonRow[] = [
  {
    type: 'Acmena smithii (Lilly Pilly)',
    bestFor: 'General screening, hedges 2–4m, Frost-prone areas',
    sizeRange: '3–8m tall, 2–4m wide',
    growthRate: 'Moderate to vigorous',
    pruningTolerance: 'Excellent - recovers from hard pruning',
    coastalTolerance: 'Good - tolerates mild salt exposure',
  },
  {
    type: 'Syzygium australe (Brush Cherry)',
    bestFor: 'Hedges 1.5–3m, Psyllid-prone areas',
    sizeRange: '3–5m tall, 2–3m wide',
    growthRate: 'Moderate',
    pruningTolerance: 'Very good - responds well to regular pruning',
    coastalTolerance: 'Fair - prefers some shelter from salt',
  },
  {
    type: 'Syzygium luehmannii (Riberry)',
    bestFor: 'Tall screens 4m+, Feature trees',
    sizeRange: '5–10m+ tall, 3–5m wide',
    growthRate: 'Vigorous when young, moderate with age',
    pruningTolerance: 'Good - can be pruned but naturally large',
    coastalTolerance: 'Fair - needs protection from severe exposure',
  },
  {
    type: 'Waterhousea floribunda (Weeping Lilly Pilly)',
    bestFor: 'Tall screens 4m+, Fast screening needs',
    sizeRange: '5–8m+ tall, 3–5m wide',
    growthRate: 'Vigorous - faster than many other types',
    pruningTolerance: 'Good - handles regular pruning when young',
    coastalTolerance: 'Fair to good - moderate salt tolerance',
  },
  {
    type: 'Dwarf/compact forms (various)',
    bestFor: 'Low hedges under 1.5m, Small spaces',
    sizeRange: '0.5–1.5m tall, 0.5–1m wide',
    growthRate: 'Slow to moderate',
    pruningTolerance: 'Variable - check specific variety',
    coastalTolerance: 'Variable - check specific variety',
  },
]

interface VarietyComparisonTableProps {
  caption?: string
  className?: string
  showDecisionFlow?: boolean
}

export default function VarietyComparisonTable({
  caption = 'Comparison of lilly pilly types for privacy hedges.',
  className = '',
  showDecisionFlow = true,
}: VarietyComparisonTableProps) {
  return (
    <div className={`my-6 ${className}`}>
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-sm">
          <caption className="caption-bottom text-xs text-gray-600 py-2 text-left">
            {caption}
          </caption>
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 text-left font-semibold text-gray-900 border-b border-gray-200 whitespace-nowrap">
                Type
              </th>
              <th className="px-3 py-2 text-left font-semibold text-gray-900 border-b border-gray-200">
                Best For
              </th>
              <th className="px-3 py-2 text-left font-semibold text-gray-900 border-b border-gray-200 whitespace-nowrap">
                Size Range
              </th>
              <th className="px-3 py-2 text-left font-semibold text-gray-900 border-b border-gray-200">
                Growth Rate
              </th>
              <th className="px-3 py-2 text-left font-semibold text-gray-900 border-b border-gray-200">
                Pruning Tolerance
              </th>
              <th className="px-3 py-2 text-left font-semibold text-gray-900 border-b border-gray-200">
                Coastal Tolerance
              </th>
            </tr>
          </thead>
          <tbody>
            {varietyData.map((row, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="px-3 py-2 border-b border-gray-100 font-medium text-gray-900 whitespace-nowrap">
                  {row.type}
                </td>
                <td className="px-3 py-2 border-b border-gray-100 text-gray-700">
                  {row.bestFor}
                </td>
                <td className="px-3 py-2 border-b border-gray-100 text-gray-700 whitespace-nowrap">
                  {row.sizeRange}
                </td>
                <td className="px-3 py-2 border-b border-gray-100 text-gray-700">
                  {row.growthRate}
                </td>
                <td className="px-3 py-2 border-b border-gray-100 text-gray-700">
                  {row.pruningTolerance}
                </td>
                <td className="px-3 py-2 border-b border-gray-100 text-gray-700">
                  {row.coastalTolerance}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showDecisionFlow && (
        <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-3">
            Quick Variety Selection Guide
          </h4>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start">
              <span className="text-primary-600 mr-2 flex-shrink-0">•</span>
              <span><strong>Frost-prone area?</strong> Acmena smithii generally handles cold better than most Syzygium species.</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2 flex-shrink-0">•</span>
              <span><strong>Need quick privacy?</strong> Waterhousea floribunda grows faster initially, though ultimately very large.</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2 flex-shrink-0">•</span>
              <span><strong>Limited space?</strong> Dwarf or compact forms reach 0.5–1.5m and suit small gardens.</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2 flex-shrink-0">•</span>
              <span><strong>Coastal site?</strong> Acmena smithii generally offers better salt tolerance than many alternatives.</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2 flex-shrink-0">•</span>
              <span><strong>Psyllid problems in your area?</strong> Select varieties bred for psyllid resistance—check local nursery advice.</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2 flex-shrink-0">•</span>
              <span><strong>Formal hedge desired?</strong> Syzygium australe typically responds very well to frequent pruning for structured shapes.</span>
            </li>
          </ul>
        </div>
      )}

      <p className="text-xs text-gray-600 mt-2 italic">
        Characteristics vary by specific cultivar and growing conditions. Consult local nurseries for varieties suited to your region.
      </p>
    </div>
  )
}
