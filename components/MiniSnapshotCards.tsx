interface MiniSnapshotCard {
  icon: string
  label: string
  value: string
  tip: string
}

export default function MiniSnapshotCards({ cards }: { cards: MiniSnapshotCard[] }) {
  return (
    <section className="section-container">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Care Snapshot</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="card card-hover">
            <div className="text-2xl mb-2" aria-hidden="true">
              {card.icon}
            </div>
            <h3 className="font-medium text-gray-900 mb-1">{card.label}</h3>
            <p className="text-sm text-gray-700 mb-2">{card.value}</p>
            <p className="text-xs text-primary-700 font-medium">Tip: {card.tip}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
