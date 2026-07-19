import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FiSearch, FiX } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard/ProductCard'
import { fadeUp, staggerContainer, staggerItem, pageVariants } from '../hooks/useAnimations'

const sortOptions = [
  { value: 'default',    label: 'Featured' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Top Rated' },
  { value: 'discount',   label: 'Biggest Discount' },
]

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [localSearch, setLocalSearch]   = useState(searchParams.get('search') || '')

  const activeCategory = searchParams.get('category') || 'All'
  const activeSort     = searchParams.get('sort')     || 'default'
  const activeSearch   = searchParams.get('search')   || ''

  const setParam = (key, value) => {
    const next = new URLSearchParams(searchParams)
    if (value && value !== 'All' && value !== 'default') next.set(key, value)
    else next.delete(key)
    setSearchParams(next)
  }

  const filtered = useMemo(() => {
    let list = [...products]
    if (activeCategory !== 'All') list = list.filter(p => p.category === activeCategory)
    if (activeSearch)
      list = list.filter(p =>
        p.name.toLowerCase().includes(activeSearch.toLowerCase()) ||
        p.description.toLowerCase().includes(activeSearch.toLowerCase())
      )
    switch (activeSort) {
      case 'price-asc':  list.sort((a, b) => a.price - b.price); break
      case 'price-desc': list.sort((a, b) => b.price - a.price); break
      case 'rating':     list.sort((a, b) => b.rating - a.rating); break
      case 'discount':   list.sort((a, b) => (b.originalPrice - b.price) - (a.originalPrice - a.price)); break
    }
    return list
  }, [activeCategory, activeSearch, activeSort])

  const handleSearch = (e) => {
    e.preventDefault()
    setParam('search', localSearch)
  }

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
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="mb-8">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
            {activeCategory === 'All' ? 'All Products' : activeCategory}
          </h1>
          <p className="text-gray-400">{filtered.length} products found</p>
        </motion.div>

        {/* Search + Sort */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
          className="flex flex-col md:flex-row gap-4 mb-8"
        >
          <form onSubmit={handleSearch} className="flex-1 flex gap-2">
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                value={localSearch}
                onChange={e => setLocalSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-white/5 border border-white/10 rounded-full pl-11 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 text-sm"
              />
              <AnimatePresence>
                {localSearch && (
                  <motion.button
                    type="button"
                    onClick={() => { setLocalSearch(''); setParam('search', '') }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                  >
                    <FiX size={16} />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
            <motion.button
              type="submit"
              className="bg-primary-600 hover:bg-primary-500 text-white px-5 py-3 rounded-full text-sm font-medium transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Search
            </motion.button>
          </form>

          <motion.select
            value={activeSort}
            onChange={e => setParam('sort', e.target.value)}
            className="bg-white/5 border border-white/10 rounded-full px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500 cursor-pointer"
            whileFocus={{ borderColor: '#c026d3' }}
          >
            {sortOptions.map(o => (
              <option key={o.value} value={o.value} className="bg-gray-900">{o.label}</option>
            ))}
          </motion.select>
        </motion.div>

        {/* Category Pills */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex gap-2 overflow-x-auto pb-2 mb-8"
        >
          {categories.map((cat, i) => (
            <motion.button
              key={cat}
              variants={staggerItem}
              onClick={() => setParam('category', cat)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
                  : 'glass text-gray-300 hover:text-white hover:border-white/20'
              }`}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Active filters */}
        <AnimatePresence>
          {(activeSearch || activeCategory !== 'All') && (
            <motion.div
              className="flex flex-wrap gap-2 mb-6"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              {activeSearch && (
                <motion.span
                  className="flex items-center gap-1.5 glass rounded-full px-3 py-1 text-sm text-primary-300"
                  initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                >
                  Search: "{activeSearch}"
                  <button onClick={() => { setLocalSearch(''); setParam('search', '') }}><FiX size={13} /></button>
                </motion.span>
              )}
              {activeCategory !== 'All' && (
                <motion.span
                  className="flex items-center gap-1.5 glass rounded-full px-3 py-1 text-sm text-primary-300"
                  initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                >
                  {activeCategory}
                  <button onClick={() => setParam('category', 'All')}><FiX size={13} /></button>
                </motion.span>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={`${activeCategory}-${activeSearch}-${activeSort}`}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filtered.map(p => (
                <motion.div key={p.id} variants={staggerItem}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              className="text-center py-24"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <motion.div
                className="text-6xl mb-4"
                animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                🔍
              </motion.div>
              <h3 className="text-white text-xl font-semibold mb-2">No products found</h3>
              <p className="text-gray-400 mb-6">Try adjusting your search or filter criteria.</p>
              <motion.button
                onClick={() => { setSearchParams({}); setLocalSearch('') }}
                className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-3 rounded-full text-sm font-medium transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Clear All Filters
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
