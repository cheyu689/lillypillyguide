const snapshotData = [
  {
    icon: '☀️',
    title: 'Light',
    value: 'Full sun to part shade',
    tip: 'More sun = denser growth, better flowering',
  },
  {
    icon: '💧',
    title: 'Water',
    value: 'Regular watering needed',
    tip: 'Deep water 2–3 times/week in establishment (first 8–12 weeks)',
  },
  {
    icon: '📏',
    title: 'Growth Rate',
    value: 'Fast to moderate',
    tip: 'Expect 30–100cm per year depending on variety and conditions',
  },
  {
    icon: '🌳',
    title: 'Mature Size',
    value: '2–8m tall',
    tip: 'Check the tag: some dwarf forms stay under 1m',
  },
  {
    icon: '✂️',
    title: 'Pruning',
    value: '2–3 times per year',
    tip: 'Light and frequent is better than heavy once-a-year cuts',
  },
  {
    icon: '🌱',
    title: 'Soil',
    value: 'Well-drained preferred',
    tip: 'Improve clay with compost; raise beds if drainage is poor',
  },
  {
    icon: '🏡',
    title: 'Hedge Use',
    value: 'Excellent',
    tip: 'One of the most popular hedging plants in Australia',
  },
  {
    icon: '🫐',
    title: 'Fruit',
    value: 'Edible',
    tip: 'Magenta or purple berries; use in jams or eat fresh',
  },
]

export default function SnapshotCards() {
  return (
    <section className="section-container" id="quick-care">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Quick Care Snapshot</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {snapshotData.map((item) => (
          <div key={item.title} className="card card-hover">
            <div className="text-2xl mb-2" aria-hidden="true">
              {item.icon}
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
            <p className="text-sm text-gray-700 mb-2">{item.value}</p>
            <p className="text-xs text-primary-700 font-medium">
              Tip: {item.tip}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
