/**
 * SpacingQuickTable - Reusable spacing reference table for blog posts.
 *
 * Displays recommended spacing ranges based on target height, density goals,
 * site conditions, and plant size. Mobile-friendly with horizontal scroll.
 */

export interface SpacingTableRow {
  targetHeight: string
  densityGoal: string
  siteCondition: string
  plantSize: string
  spacingRange: string
  notes: string
}

const spacingData: SpacingTableRow[] = [
  {
    targetHeight: 'Low hedge (under 1m)',
    densityGoal: 'Solid screen',
    siteCondition: 'Average site',
    plantSize: '200mm tube',
    spacingRange: '0.5–0.8m',
    notes: 'Dwarf varieties only. Fill-in 6–12 months.',
  },
  {
    targetHeight: 'Low hedge (under 1m)',
    densityGoal: 'Solid screen',
    siteCondition: 'Average site',
    plantSize: 'Advanced 1m+',
    spacingRange: '0.6–0.9m',
    notes: 'Immediate height, faster fill.',
  },
  {
    targetHeight: 'Medium hedge (1–2m)',
    densityGoal: 'Solid screen',
    siteCondition: 'Average site',
    plantSize: '200mm tube',
    spacingRange: '0.8–1.2m',
    notes: 'Standard privacy hedge spacing.',
  },
  {
    targetHeight: 'Medium hedge (1–2m)',
    densityGoal: 'Solid screen',
    siteCondition: 'Average site',
    plantSize: 'Advanced 1.5m+',
    spacingRange: '1.0–1.4m',
    notes: 'Quicker privacy, higher cost.',
  },
  {
    targetHeight: 'Tall hedge (2–4m)',
    densityGoal: 'Solid screen',
    siteCondition: 'Average site',
    plantSize: '300mm pot',
    spacingRange: '1.0–1.5m',
    notes: 'Allow for mature width.',
  },
  {
    targetHeight: 'Tall hedge (2–4m)',
    densityGoal: 'Solid screen',
    siteCondition: 'Poor/exposed',
    plantSize: '300mm pot',
    spacingRange: '0.8–1.2m',
    notes: 'Closer to compensate for stress.',
  },
  {
    targetHeight: 'Screen (4m+)',
    densityGoal: 'Visual barrier',
    siteCondition: 'Average site',
    plantSize: 'Advanced 2m+',
    spacingRange: '1.5–2.0m',
    notes: 'Individual trees becoming screen.',
  },
  {
    targetHeight: 'Screen (4m+)',
    densityGoal: 'Dense screen',
    siteCondition: 'Average site',
    plantSize: '300mm pot',
    spacingRange: '1.2–1.8m',
    notes: 'Longer timeframe, more plants.',
  },
]

interface SpacingQuickTableProps {
  caption?: string
  className?: string
}

export default function SpacingQuickTable({ caption = 'Spacing recommendations by target height and site conditions.', className = '' }: SpacingQuickTableProps) {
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
                Target Height
              </th>
              <th className="px-3 py-2 text-left font-semibold text-gray-900 border-b border-gray-200 whitespace-nowrap">
                Density Goal
              </th>
              <th className="px-3 py-2 text-left font-semibold text-gray-900 border-b border-gray-200 whitespace-nowrap">
                Site Condition
              </th>
              <th className="px-3 py-2 text-left font-semibold text-gray-900 border-b border-gray-200 whitespace-nowrap">
                Plant Size
              </th>
              <th className="px-3 py-2 text-left font-semibold text-gray-900 border-b border-gray-200 whitespace-nowrap">
                Spacing Range
              </th>
              <th className="px-3 py-2 text-left font-semibold text-gray-900 border-b border-gray-200">
                Notes
              </th>
            </tr>
          </thead>
          <tbody>
            {spacingData.map((row, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="px-3 py-2 border-b border-gray-100 font-medium text-gray-900 whitespace-nowrap">
                  {row.targetHeight}
                </td>
                <td className="px-3 py-2 border-b border-gray-100 text-gray-700 whitespace-nowrap">
                  {row.densityGoal}
                </td>
                <td className="px-3 py-2 border-b border-gray-100 text-gray-700 whitespace-nowrap">
                  {row.siteCondition}
                </td>
                <td className="px-3 py-2 border-b border-gray-100 text-gray-700 whitespace-nowrap">
                  {row.plantSize}
                </td>
                <td className="px-3 py-2 border-b border-gray-100 font-medium text-primary-700 whitespace-nowrap">
                  {row.spacingRange}
                </td>
                <td className="px-3 py-2 border-b border-gray-100 text-gray-600">
                  {row.notes}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-600 mt-2 italic">
        Spacing varies by cultivar characteristics and site conditions. Use as a starting point and adjust based on your variety&apos;s expected mature width.
      </p>
    </div>
  )
}
