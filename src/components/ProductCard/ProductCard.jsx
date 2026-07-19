import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiShoppingCart, FiHeart, FiEye } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../../context/CartContext'
import StarRating from '../UI/StarRating'
import Badge from '../UI/Badge'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const { addItem, items } = useCart()
  const [wished, setWished] = useState(false)
  const [added, setAdded] = useState(false)
  const inCart = items.some(i => i.id === product.id)
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  const handleAddToCart = (e) => {
    e.preventDefault()
    addItem(product)
    toast.success(`${product.name} added to cart!`, { icon: '🛒' })
    setAdded(true)
    setTimeout(() => setAdded(false), 1000)
  }

  return (
    <Link to={`/products/${product.id}`} className="group block">
      <motion.div
        className="glass rounded-2xl overflow-hidden"
        whileHover={{ y: -6, boxShadow: '0 25px 50px -12px rgba(217,70,239,0.25)' }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Image */}
        <div className="relative overflow-hidden aspect-square bg-gray-900">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />

          {/* Overlay actions */}
          <motion.div
            className="absolute inset-0 bg-black/40 flex items-center justify-center gap-3"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            {/* Add to cart */}
            <motion.button
              onClick={handleAddToCart}
              className="bg-white text-gray-900 rounded-full p-3 shadow-lg"
              whileHover={{ scale: 1.15, backgroundColor: '#c026d3', color: '#fff' }}
              whileTap={{ scale: 0.9 }}
              initial={{ y: 10, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              aria-label="Add to cart"
            >
              <FiShoppingCart size={16} />
            </motion.button>

            {/* Wishlist */}
            <motion.button
              onClick={(e) => { e.preventDefault(); setWished(!wished) }}
              className={`rounded-full p-3 shadow-lg ${wished ? 'bg-red-500 text-white' : 'bg-white text-gray-900'}`}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              animate={wished ? { scale: [1, 1.4, 1] } : {}}
              transition={{ duration: 0.3 }}
              aria-label="Wishlist"
            >
              <FiHeart size={16} />
            </motion.button>

            {/* Quick view */}
            <motion.div
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
            >
              <Link
                to={`/products/${product.id}`}
                onClick={e => e.stopPropagation()}
                className="bg-white text-gray-900 rounded-full p-3 shadow-lg flex items-center justify-center hover:bg-primary-500 hover:text-white transition-colors"
                aria-label="Quick view"
              >
                <FiEye size={16} />
              </Link>
            </motion.div>
          </motion.div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {product.badge && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Badge label={product.badge} />
              </motion.div>
            )}
            {discount > 0 && (
              <motion.span
                className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 400 }}
              >
                -{discount}%
              </motion.span>
            )}
          </div>

          {/* In-cart indicator */}
          <AnimatePresence>
            {inCart && (
              <motion.div
                className="absolute top-3 right-3 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 20 }}
              >
                <FiShoppingCart size={12} className="text-white" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-gray-400 text-xs mb-1">{product.category}</p>
          <h3 className="text-white font-semibold text-sm mb-2 line-clamp-2 group-hover:text-primary-400 transition-colors">
            {product.name}
          </h3>

          <div className="flex items-center gap-2 mb-3">
            <StarRating rating={product.rating} />
            <span className="text-gray-500 text-xs">({product.reviews.toLocaleString()})</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-white font-bold">${product.price.toFixed(2)}</span>
              <span className="text-gray-500 text-xs line-through">${product.originalPrice.toFixed(2)}</span>
            </div>

            <motion.button
              onClick={handleAddToCart}
              className="bg-primary-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full relative overflow-hidden"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              animate={added ? { backgroundColor: ['#c026d3', '#22c55e', '#c026d3'] } : {}}
              transition={{ duration: 0.5 }}
            >
              {added ? '✓ Added' : 'Add'}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
