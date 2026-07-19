import { Link, useNavigate } from 'react-router-dom'
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiArrowRight } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { fadeUp, staggerContainer, staggerItem, pageVariants } from '../hooks/useAnimations'

export default function CartPage() {
  const { items, removeItem, updateQty, totalPrice, totalItems, clearCart } = useCart()
  const navigate = useNavigate()

  if (items.length === 0) {
    return (
      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="min-h-screen pt-32 flex flex-col items-center justify-center text-center px-4"
      >
        <motion.div
          className="text-8xl mb-6"
          animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          🛒
        </motion.div>
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-3xl font-black text-white mb-3"
        >
          Your cart is empty
        </motion.h2>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
          className="text-gray-400 mb-8 max-w-sm"
        >
          Looks like you haven't added anything yet. Start shopping!
        </motion.p>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold px-8 py-4 rounded-full transition-colors"
          >
            <FiShoppingBag size={18} /> Start Shopping
          </Link>
        </motion.div>
      </motion.div>
    )
  }

  const shipping = totalPrice > 50 ? 0 : 9.99
  const tax      = totalPrice * 0.08
  const grand    = totalPrice + shipping + tax

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen pt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-between mb-8"
        >
          <h1 className="text-3xl font-black text-white">
            Shopping Cart <span className="text-primary-400">({totalItems})</span>
          </h1>
          <motion.button
            onClick={clearCart}
            className="text-gray-400 hover:text-red-400 text-sm flex items-center gap-1.5 transition-colors"
            whileHover={{ scale: 1.05, x: 2 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiTrash2 size={15} /> Clear All
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items list */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence initial={false}>
              {items.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -40, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 40, scale: 0.9, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="glass rounded-2xl p-4 flex gap-4 items-start"
                >
                  <Link to={`/products/${item.id}`} className="flex-shrink-0">
                    <motion.img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover"
                      whileHover={{ scale: 1.05 }}
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/products/${item.id}`}
                      className="text-white font-semibold text-sm hover:text-primary-400 transition-colors block truncate"
                    >
                      {item.name}
                    </Link>
                    <p className="text-gray-400 text-xs mt-0.5">{item.category}</p>

                    <div className="flex items-center justify-between mt-3">
                      {/* Qty */}
                      <div className="flex items-center gap-2 glass rounded-full px-2 py-1">
                        <motion.button
                          onClick={() => updateQty(item.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.8 }}
                          aria-label="Decrease"
                        >
                          <FiMinus size={12} />
                        </motion.button>
                        <motion.span
                          key={item.quantity}
                          className="text-white text-sm font-semibold w-5 text-center"
                          initial={{ scale: 1.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 400 }}
                        >
                          {item.quantity}
                        </motion.span>
                        <motion.button
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.8 }}
                          aria-label="Increase"
                        >
                          <FiPlus size={12} />
                        </motion.button>
                      </div>

                      <div className="flex items-center gap-4">
                        <motion.span
                          key={item.price * item.quantity}
                          className="text-white font-bold"
                          initial={{ scale: 1.2, color: '#d946ef' }}
                          animate={{ scale: 1, color: '#ffffff' }}
                          transition={{ duration: 0.3 }}
                        >
                          ${(item.price * item.quantity).toFixed(2)}
                        </motion.span>
                        <motion.button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-500 hover:text-red-400 transition-colors"
                          whileHover={{ scale: 1.2, rotate: 10 }}
                          whileTap={{ scale: 0.8 }}
                          aria-label="Remove"
                        >
                          <FiTrash2 size={16} />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="glass rounded-2xl p-6 sticky top-28">
              <h2 className="text-white font-bold text-lg mb-6">Order Summary</h2>
              <div className="space-y-3 mb-6">
                {[
                  { label: `Subtotal (${totalItems} items)`, value: `$${totalPrice.toFixed(2)}`, highlight: false },
                  { label: 'Shipping', value: shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`, highlight: shipping === 0 },
                  { label: 'Tax (8%)', value: `$${tax.toFixed(2)}`, highlight: false },
                ].map(({ label, value, highlight }) => (
                  <motion.div
                    key={label}
                    className="flex justify-between text-sm"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <span className="text-gray-400">{label}</span>
                    <span className={highlight ? 'text-green-400 font-medium' : 'text-white'}>{value}</span>
                  </motion.div>
                ))}
                {shipping > 0 && (
                  <p className="text-xs text-gray-500">Add ${(50 - totalPrice).toFixed(2)} more for free shipping</p>
                )}
              </div>

              <div className="border-t border-white/10 pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-white font-bold">Total</span>
                  <motion.span
                    key={grand}
                    className="text-white font-black text-xl"
                    initial={{ scale: 1.15, color: '#d946ef' }}
                    animate={{ scale: 1, color: '#ffffff' }}
                    transition={{ duration: 0.4 }}
                  >
                    ${grand.toFixed(2)}
                  </motion.span>
                </div>
              </div>

              <motion.button
                onClick={() => navigate('/checkout')}
                className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold py-4 rounded-full transition-colors"
                whileHover={{ scale: 1.03, boxShadow: '0 10px 30px rgba(192,38,211,0.4)' }}
                whileTap={{ scale: 0.97 }}
              >
                Checkout <FiArrowRight size={18} />
              </motion.button>

              <Link
                to="/products"
                className="block text-center text-gray-400 hover:text-white text-sm mt-4 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
