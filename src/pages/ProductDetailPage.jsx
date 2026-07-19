import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { FiShoppingCart, FiHeart, FiArrowLeft, FiMinus, FiPlus, FiCheck, FiTruck, FiShield } from 'react-icons/fi'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import StarRating from '../components/UI/StarRating'
import Badge from '../components/UI/Badge'
import ProductCard from '../components/ProductCard/ProductCard'
import toast from 'react-hot-toast'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => p.id === Number(id))
  const { addItem, items } = useCart()
  const [qty, setQty] = useState(1)
  const [wished, setWished] = useState(false)
  const [activeTab, setActiveTab] = useState('description')

  if (!product) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center text-center">
        <div className="text-6xl mb-4">😕</div>
        <h2 className="text-2xl text-white font-bold mb-2">Product not found</h2>
        <Link to="/products" className="text-primary-400 hover:text-primary-300 mt-4">← Back to Products</Link>
      </div>
    )
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
  const inCart = items.some(i => i.id === product.id)

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addItem(product)
    toast.success(`${qty}x ${product.name} added to cart!`, { icon: '🛒' })
  }

  const handleBuyNow = () => {
    handleAddToCart()
    navigate('/cart')
  }

  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-white transition-colors">Products</Link>
          <span>/</span>
          <Link to={`/products?category=${product.category}`} className="hover:text-white transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-white truncate max-w-[200px]">{product.name}</span>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Image */}
          <div className="relative">
            <div className="glass rounded-3xl overflow-hidden aspect-square">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <Badge label={product.badge} />
              {discount > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full w-fit">
                  -{discount}% OFF
                </span>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <p className="text-primary-400 text-sm font-semibold uppercase tracking-wider mb-2">{product.category}</p>
            <h1 className="text-3xl md:text-4xl font-black text-white mb-4">{product.name}</h1>

            <div className="flex items-center gap-4 mb-6">
              <StarRating rating={product.rating} size="md" />
              <span className="text-gray-400 text-sm">{product.rating} ({product.reviews.toLocaleString()} reviews)</span>
            </div>

            <div className="flex items-baseline gap-4 mb-6">
              <span className="text-4xl font-black text-white">${product.price.toFixed(2)}</span>
              <span className="text-xl text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
              <span className="text-green-400 font-semibold text-sm">Save ${(product.originalPrice - product.price).toFixed(2)}</span>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-6">
              {product.features.map(f => (
                <span key={f} className="flex items-center gap-1.5 glass rounded-full px-3 py-1.5 text-xs text-gray-300">
                  <FiCheck size={12} className="text-primary-400" /> {f}
                </span>
              ))}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <div className={`w-2 h-2 rounded-full ${product.stock > 10 ? 'bg-green-400' : 'bg-amber-400'} animate-pulse`} />
              <span className="text-sm text-gray-300">
                {product.stock > 10 ? 'In Stock' : `Only ${product.stock} left!`}
              </span>
            </div>

            {/* Qty selector */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-gray-400 text-sm">Quantity:</span>
              <div className="flex items-center gap-3 glass rounded-full px-2 py-1">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                  aria-label="Decrease quantity"
                >
                  <FiMinus size={14} />
                </button>
                <span className="text-white font-semibold w-6 text-center">{qty}</span>
                <button
                  onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                  aria-label="Increase quantity"
                >
                  <FiPlus size={14} />
                </button>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold py-4 rounded-full transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary-500/30"
              >
                <FiShoppingCart size={18} />
                {inCart ? 'Add More' : 'Add to Cart'}
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 glass hover:border-primary-500/50 hover:bg-primary-500/10 text-white font-semibold py-4 rounded-full transition-all hover:scale-105"
              >
                Buy Now
              </button>
              <button
                onClick={() => setWished(!wished)}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-105 ${
                  wished ? 'bg-red-500 text-white' : 'glass text-gray-400 hover:text-red-400'
                }`}
                aria-label="Wishlist"
              >
                <FiHeart size={20} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-3 glass rounded-xl p-3">
                <FiTruck size={20} className="text-primary-400 flex-shrink-0" />
                <div>
                  <p className="text-white text-xs font-semibold">Free Shipping</p>
                  <p className="text-gray-400 text-xs">Delivery in 3-5 days</p>
                </div>
              </div>
              <div className="flex items-center gap-3 glass rounded-xl p-3">
                <FiShield size={20} className="text-primary-400 flex-shrink-0" />
                <div>
                  <p className="text-white text-xs font-semibold">2 Year Warranty</p>
                  <p className="text-gray-400 text-xs">Full coverage</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-20">
          <div className="flex gap-6 border-b border-white/10 mb-8">
            {['description', 'features', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-semibold capitalize border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'text-primary-400 border-primary-400'
                    : 'text-gray-400 border-transparent hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <div className="glass rounded-2xl p-6">
              <p className="text-gray-300 leading-relaxed text-sm">{product.description}</p>
            </div>
          )}
          {activeTab === 'features' && (
            <div className="glass rounded-2xl p-6">
              <ul className="space-y-3">
                {product.features.map(f => (
                  <li key={f} className="flex items-center gap-3 text-gray-300 text-sm">
                    <FiCheck size={16} className="text-primary-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className="glass rounded-2xl p-6 text-center py-12">
              <StarRating rating={product.rating} size="lg" />
              <p className="text-4xl font-black text-white mt-3 mb-1">{product.rating}</p>
              <p className="text-gray-400 text-sm">Based on {product.reviews.toLocaleString()} reviews</p>
            </div>
          )}
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 className="text-2xl font-black text-white mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
