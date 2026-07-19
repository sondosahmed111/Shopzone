import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa'

export default function StarRating({ rating, size = 'sm' }) {
  const sizes = { sm: 'text-xs', md: 'text-sm', lg: 'text-base' }
  const stars = []
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push(<FaStar key={i} />)
    else if (rating >= i - 0.5) stars.push(<FaStarHalfAlt key={i} />)
    else stars.push(<FaRegStar key={i} />)
  }
  return (
    <div className={`flex items-center gap-0.5 text-amber-400 ${sizes[size]}`}>
      {stars}
    </div>
  )
}
