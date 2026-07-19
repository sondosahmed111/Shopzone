import { Link } from 'react-router-dom'
import { FiArrowRight, FiShield, FiTruck, FiRefreshCw, FiStar } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard/ProductCard'
import {
  fadeUp, fadeIn, fadeLeft, fadeRight,
  scaleIn, staggerContainer, staggerItem, pageVariants,
} from '../hooks/useAnimations'

const features = [
  { icon: FiTruck,      title: 'Free Shipping',    desc: 'On all orders over $50' },
  { icon: FiShield,     title: 'Secure Payment',   desc: '100% secure transactions' },
  { icon: FiRefreshCw,  title: 'Easy Returns',     desc: '30-day hassle-free returns' },
  { icon: FiStar,       title: 'Premium Quality',  desc: 'Curated top-tier products' },
]

const stats = [
  { value: '50K+', label: 'Happy Customers' },
  { value: '1,200+', label: 'Products' },
  { value: '4.9★', label: 'Avg. Rating' },
  { value: '99%', label: 'Satisfaction' },
]

export default function HomePage() {
  const featured = products.filter(p => p.badge).slice(0, 4)
  const topRated = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4)

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background blobs */}
        <div className="absolute inset-0 bg-gray-950">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-600/15 rounded-full blur-3xl"
            animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-900/10 rounded-full blur-3xl"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          {/* Badge */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 text-sm text-primary-300"
          >
            <motion.span
              className="w-2 h-2 bg-primary-400 rounded-full"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            Summer Sale — Up to 40% off
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight"
          >
            Shop the Future.<br />
            <motion.span
              className="gradient-text"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              Live Premium.
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Discover thousands of curated products — from cutting-edge electronics to luxury fashion.
            Free shipping, easy returns, and unbeatable prices.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold px-8 py-4 rounded-full transition-colors text-lg shadow-lg shadow-primary-500/30"
              >
                Shop Now <FiArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/products?category=Electronics"
                className="inline-flex items-center gap-2 glass hover:border-primary-500/50 text-white font-semibold px-8 py-4 rounded-full transition-all text-lg"
              >
                Explore Tech
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-3xl mx-auto"
          >
            {stats.map(({ value, label }) => (
              <motion.div
                key={label}
                variants={staggerItem}
                whileHover={{ scale: 1.06, y: -4 }}
                className="glass rounded-2xl p-4 cursor-default"
              >
                <div className="text-2xl font-black gradient-text mb-1">{value}</div>
                <div className="text-gray-400 text-xs">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────── */}
      <section className="py-16 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {features.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                variants={staggerItem}
                whileHover={{ scale: 1.04, y: -4 }}
                className="flex items-start gap-4 p-5 glass rounded-2xl"
              >
                <motion.div
                  className="w-10 h-10 bg-primary-500/20 rounded-xl flex items-center justify-center flex-shrink-0"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  <Icon size={20} className="text-primary-400" />
                </motion.div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
                  <p className="text-gray-400 text-xs">{desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <p className="text-primary-400 text-sm font-semibold uppercase tracking-wider mb-2">Handpicked</p>
              <h2 className="text-3xl md:text-4xl font-black text-white">Featured Products</h2>
            </div>
            <motion.div whileHover={{ x: 4 }}>
              <Link to="/products" className="hidden md:flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium transition-colors">
                View All <FiArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featured.map(p => (
              <motion.div key={p.id} variants={staggerItem}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Banner CTA ────────────────────────────────────── */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-900 via-primary-800 to-pink-900 p-12 text-center"
          >
            <motion.div
              className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            />
            <div className="relative">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-4xl font-black text-white mb-4"
              >
                Summer Sale is Live! 🔥
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35 }}
                className="text-primary-200 text-lg mb-8 max-w-xl mx-auto"
              >
                Score up to 40% off on top brands. Limited time offer — don't miss out.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
              >
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 bg-white text-primary-700 font-bold px-8 py-4 rounded-full hover:shadow-lg transition-all"
                >
                  Shop the Sale <FiArrowRight size={18} />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Top Rated ─────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <p className="text-primary-400 text-sm font-semibold uppercase tracking-wider mb-2">Community Picks</p>
              <h2 className="text-3xl md:text-4xl font-black text-white">Top Rated</h2>
            </div>
            <motion.div whileHover={{ x: 4 }}>
              <Link to="/products?sort=rating" className="hidden md:flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium transition-colors">
                See More <FiArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {topRated.map(p => (
              <motion.div key={p.id} variants={staggerItem}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Categories ────────────────────────────────────── */}
      <section className="py-10 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="text-primary-400 text-sm font-semibold uppercase tracking-wider mb-2">Browse By</p>
            <h2 className="text-3xl md:text-4xl font-black text-white">Categories</h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {[
              { name: 'Electronics', emoji: '⚡', color: 'from-blue-600/20 to-cyan-600/20' },
              { name: 'Fashion',     emoji: '👗', color: 'from-pink-600/20 to-rose-600/20' },
              { name: 'Sports',      emoji: '🏃', color: 'from-green-600/20 to-emerald-600/20' },
              { name: 'Beauty',      emoji: '✨', color: 'from-purple-600/20 to-violet-600/20' },
              { name: 'Home & Living', emoji: '🏠', color: 'from-amber-600/20 to-orange-600/20' },
            ].map(({ name, emoji, color }) => (
              <motion.div
                key={name}
                variants={staggerItem}
                whileHover={{ scale: 1.07, y: -6 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={`/products?category=${name}`}
                  className={`glass bg-gradient-to-br ${color} rounded-2xl p-6 text-center block hover:border-white/20 group transition-colors`}
                >
                  <motion.div
                    className="text-4xl mb-3"
                    whileHover={{ rotate: [0, -10, 10, -5, 5, 0], scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                  >
                    {emoji}
                  </motion.div>
                  <h3 className="text-white font-semibold text-sm group-hover:text-primary-300 transition-colors">{name}</h3>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
