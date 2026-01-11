/**
 * CoastalPlantingChecklist - Reusable coastal planting checklist component for blog posts.
 *
 * Provides a comprehensive checklist for establishing lilly pilly hedges in
 * coastal conditions. Includes site assessment, soil & drainage, planting,
 * watering, wind/salt protection, pruning, and pest management sections.
 * Also includes a "Top 5 coastal mistakes" callout box.
 */

const checklistSections = [
  {
    title: 'Site Assessment',
    items: [
      'Measure distance from ocean and prevailing wind direction',
      'Observe existing vegetation success for climate clues',
      'Test soil drainage (dig a hole, fill with water, observe drainage rate)',
      'Identify natural windbreaks or opportunities to create them',
      'Note sun exposure throughout the day',
    ],
  },
  {
    title: 'Soil & Drainage',
    items: [
      'Incorporate organic matter (compost, well-rotted manure) before planting',
      'Improve drainage in heavy or waterlogged soils with gypsum or raised mounds',
      'Apply wetting agent to sandy, hydrophobic soils to improve water penetration',
      'Mulch with chunky organic mulch (5–10cm deep) to retain moisture',
      'Avoid placing mulch against trunks to prevent collar rot',
    ],
  },
  {
    title: 'Planting',
    items: [
      'Plant in autumn or spring when temperatures are moderate',
      'Dig holes 2–3 times wider than root ball but no deeper than container',
      'Tease matted roots gently to encourage outward growth',
      'Plant at same depth as in container (root flare visible at surface)',
      'Water in thoroughly after planting to settle soil and eliminate air pockets',
      'Consider temporary windbreak cloth for very exposed sites',
    ],
  },
  {
    title: 'Watering',
    items: [
      'Water deeply 2–3 times per week during establishment (first 3–6 months)',
      'Increase frequency during hot, windy weather—coastal winds dessicate foliage quickly',
      'Use drip irrigation or soaker hoses to deliver water directly to root zones',
      'Water in early morning to reduce evaporation and allow foliage to dry',
      'Reduce frequency gradually as plants establish—deep, infrequent watering encourages deep roots',
    ],
  },
  {
    title: 'Wind & Salt Protection',
    items: [
      'Rinse foliage with fresh water after severe salt storms or onshore wind events',
      'Install temporary shadecloth or windbreak cloth during severe weather events',
      'Plant in sheltered areas behind buildings, dunes, or established vegetation',
      'Consider staged planting: establish tolerant windbreak species first, then main hedge',
      'Accept that windward sides may show more stress—this is normal coastal adaptation',
    ],
  },
  {
    title: 'Pruning & Maintenance',
    items: [
      'Avoid heavy pruning during establishment—plants need foliage for energy',
      'Remove dead or damaged branches after severe weather to maintain plant health',
      'Prune in late winter to early spring in most Australian coastal regions',
      'Accept asymmetric growth—windward sides naturally grow denser and shorter',
      'Monitor for salt burn symptoms (browning on windward edges) and rinse if severe',
    ],
  },
  {
    title: 'Pest Monitoring',
    items: [
      'Inspect regularly for psyllid bumps on new growth—coastal stress increases susceptibility',
      'Watch for sooty mould indicating sap-sucking insect activity',
      'Check for scale insects, particularly on stressed or sheltered plants',
      'Monitor for myrtle rust, especially in humid coastal conditions',
      'Address pest issues early—stressed plants have less resilience to infestations',
    ],
  },
]

const topMistakes = [
  {
    mistake: 'Ignoring distance from ocean',
    solution: 'First-line (frontal dune) sites need very tolerant species. Second-line or set-back properties have more options.',
  },
  {
    mistake: 'Underestimating wind exposure',
    solution: 'Coastal winds dry and damage foliage. Provide temporary protection during establishment and stage plantings for very exposed sites.',
  },
  {
    mistake: 'Poor soil preparation',
    solution: 'Sandy coastal soils need organic matter and wetting agents. Improve soil before planting, not after.',
  },
  {
    mistake: 'Insufficient water during establishment',
    solution: 'Coastal winds increase moisture loss. New plantings typically need 2–3 deep waterings per week until established.',
  },
  {
    mistake: 'Not rinsing salt after storms',
    solution: 'Salt accumulates on foliage and burns tissue. Rinse with fresh water after severe onshore events.',
  },
]

interface CoastalPlantingChecklistProps {
  className?: string
  showMistakes?: boolean
}

export default function CoastalPlantingChecklist({
  className = '',
  showMistakes = true,
}: CoastalPlantingChecklistProps) {
  return (
    <div className={`my-6 ${className}`}>
      <div className="space-y-6">
        {checklistSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <h4 className="font-semibold text-gray-900">{section.title}</h4>
            </div>
            <div className="p-4 bg-white">
              <ul className="space-y-2">
                {section.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start">
                    <input
                      type="checkbox"
                      className="mt-0.5 mr-3 h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer flex-shrink-0"
                      readOnly
                    />
                    <span className="text-sm text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {showMistakes && (
        <div className="mt-8 p-5 bg-amber-50 border border-amber-200 rounded-lg">
          <h4 className="font-semibold text-amber-900 mb-4 flex items-center">
            <span className="text-amber-600 mr-2">⚠</span>
            Top 5 Coastal Planting Mistakes
          </h4>
          <div className="space-y-4">
            {topMistakes.map((item, index) => (
              <div key={index} className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-200 text-amber-800 font-semibold text-xs flex items-center justify-center mr-3 mt-0.5">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-amber-900 mb-1">
                    {item.mistake}
                  </p>
                  <p className="text-sm text-amber-800">
                    <span className="font-medium">Solution:</span> {item.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs text-gray-600 mt-4 italic">
        Coastal conditions vary by specific site. This checklist provides general guidance—local conditions may require adjustments. This is general gardening information only.
      </p>
    </div>
  )
}
