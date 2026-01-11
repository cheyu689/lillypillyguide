import Link from 'next/link'

const goals = [
  {
    title: 'Privacy Hedge',
    description: 'Dense screening for fences and boundaries',
    href: '/lilly-pilly-hedge-spacing-pruning',
    anchor: true,
  },
  {
    title: 'Coastal Screening',
    description: 'Wind and salt tolerance for seaside gardens',
    href: '#care-basics',
    anchor: true,
  },
  {
    title: 'Small Courtyard',
    description: 'Compact and dwarf varieties for tight spaces',
    href: '/best-lilly-pilly-varieties',
    anchor: false,
  },
  {
    title: 'Low Maintenance',
    description: 'Tough plants that handle some neglect',
    href: '/lilly-pilly-negatives-problems',
    anchor: false,
  },
  {
    title: 'Problem-Solving',
    description: 'Psyllid, myrtle rust, yellow leaves',
    href: '/lilly-pilly-pests-diseases',
    anchor: false,
  },
]

export default function GoalCards() {
  return (
    <section className="section-container" id="choose-your-goal">
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">Choose Your Goal</h2>
      <p className="text-gray-600 mb-6">Find the right information for your situation</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {goals.map((goal) => (
          <Link
            key={goal.title}
            href={goal.href}
            className="card card-hover block group"
          >
            <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 mb-2">
              {goal.title}
            </h3>
            <p className="text-sm text-gray-600">{goal.description}</p>
            <span className="text-xs text-primary-600 mt-3 inline-block">
              {goal.anchor ? 'Jump to section ↓' : 'Read guide →'}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
