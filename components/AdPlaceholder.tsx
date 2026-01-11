export default function AdPlaceholder({ slot }: { slot: string }) {
  return (
    <div
      data-ad-slot={slot}
      aria-label="Advertisement placeholder"
      className="w-full h-32 bg-gray-100 border border-gray-200 rounded-lg flex items-center justify-center text-gray-400 text-sm my-8"
    >
      <span>Advertisement</span>
    </div>
  )
}
