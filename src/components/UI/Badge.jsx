const variants = {
  'Best Seller':    'bg-amber-500/20 text-amber-300 border-amber-500/30',
  'New Arrival':    'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'Trending':       'bg-green-500/20 text-green-300 border-green-500/30',
  'Hot Deal':       'bg-red-500/20 text-red-300 border-red-500/30',
  'Fan Favorite':   'bg-pink-500/20 text-pink-300 border-pink-500/30',
  'Pro Choice':     'bg-purple-500/20 text-purple-300 border-purple-500/30',
  'Limited Edition':'bg-orange-500/20 text-orange-300 border-orange-500/30',
  'Top Rated':      'bg-teal-500/20 text-teal-300 border-teal-500/30',
  default:          'bg-primary-500/20 text-primary-300 border-primary-500/30',
}

export default function Badge({ label }) {
  if (!label) return null
  const cls = variants[label] || variants.default
  return (
    <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${cls}`}>
      {label}
    </span>
  )
}
