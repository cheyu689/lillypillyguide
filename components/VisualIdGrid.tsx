const visualItems = [
  {
    category: 'Leaf',
    caption: 'Glossy, lance-shaped leaves',
    tip: 'New growth is often bronze or red-toned',
    imagePlaceholder: 'leaf',
  },
  {
    category: 'Flower',
    caption: 'Fluffy white or cream flowers',
    tip: 'Usually appears in spring to early summer',
    imagePlaceholder: 'flower',
  },
  {
    category: 'Fruit',
    caption: 'Magenta to purple berries',
    tip: 'Edible and often used in jams; can stain paths',
    imagePlaceholder: 'fruit',
  },
  {
    category: 'Hedge Form',
    caption: 'Dense, responsive to pruning',
    tip: 'Regular light pruning maintains shape and density',
    imagePlaceholder: 'hedge',
  },
  {
    category: 'New Growth',
    caption: 'Bronze, red, or pink tips',
    tip: 'Protect new growth from psyllid in active seasons',
    imagePlaceholder: 'new-growth',
  },
  {
    category: 'Bark',
    caption: 'Smooth to slightly fibrous',
    tip: 'Varies by variety; some have attractive coppery tones',
    imagePlaceholder: 'bark',
  },
]

export default function VisualIdGrid() {
  return (
    <section className="section-container" id="visual-id">
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">Visual ID: What It Looks Like</h2>
      <p className="text-gray-600 mb-6">Recognise key features at different stages</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visualItems.map((item) => (
          <div key={item.category} className="card card-hover">
            <div className="aspect-video bg-gradient-to-br from-green-100 to-green-200 rounded-md mb-4 flex items-center justify-center">
              <span className="text-4xl" aria-hidden="true">
                {item.imagePlaceholder === 'leaf' && '🍃'}
                {item.imagePlaceholder === 'flower' && '🌼'}
                {item.imagePlaceholder === 'fruit' && '🫐'}
                {item.imagePlaceholder === 'hedge' && '🌿'}
                {item.imagePlaceholder === 'new-growth' && '🌱'}
                {item.imagePlaceholder === 'bark' && '🪵'}
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">{item.category}</h3>
            <p className="text-sm text-gray-600 mb-3">{item.caption}</p>
            <p className="text-xs bg-primary-50 text-primary-800 px-3 py-2 rounded-full inline-block">
              💡 {item.tip}
            </p>
          </div>
        ))}
      </div>

      <p className="text-sm text-gray-500 mt-6 text-center">
        Images are representative. Appearance varies by variety and growing conditions.
      </p>
    </section>
  )
}
