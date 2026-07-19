import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiCheck, FiShoppingBag, FiHome } from 'react-icons/fi'

export default function OrderSuccessPage() {
  const [orderId] = useState(() => '#' + Math.random().toString(36).substring(2, 10).toUpperCase())
  const [show, setShow] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="min-h-screen pt-24 flex items-center justify-center px-4">
      <div className={`text-center max-w-md w-full transition-all duration-700 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Checkmark */}
        <div className="relative inline-flex items-center justify-center mb-8">
          <div className="w-28 h-28 bg-green-500/20 rounded-full flex items-center justify-center">
            <div className="w-20 h-20 bg-green-500/30 rounded-full flex items-center justify-center">
              <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center">
                <FiCheck size={28} className="text-white" strokeWidth={3} />
              </div>
            </div>
          </div>
          {/* Animated rings */}
          <div className="absolute inset-0 rounded-full border-2 border-green-500/20 animate-ping" />
        </div>

        <h1 className="text-4xl font-black text-white mb-3">Order Confirmed!</h1>
        <p className="text-gray-400 text-lg mb-2">Thank you for your purchase 🎉</p>
        <p className="text-gray-500 text-sm mb-2">Order ID: <span className="text-primary-400 font-mono font-semibold">{orderId}</span></p>
        <p className="text-gray-500 text-sm mb-10">A confirmation email will be sent to your inbox.</p>

        <div className="glass rounded-2xl p-6 mb-8 text-left space-y-3">
          {[
            { step: 1, label: 'Order Confirmed', done: true },
            { step: 2, label: 'Processing & Packing', done: false },
            { step: 3, label: 'Shipped', done: false },
            { step: 4, label: 'Delivered in 3-5 days', done: false },
          ].map(({ step, label, done }) => (
            <div key={step} className="flex items-center gap-3">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                done ? 'bg-green-500 text-white' : 'bg-white/10 text-gray-400'
              }`}>
                {done ? <FiCheck size={14} /> : step}
              </div>
              <span className={done ? 'text-white font-medium text-sm' : 'text-gray-400 text-sm'}>{label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/products" className="flex-1 flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold py-3.5 rounded-full transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary-500/30">
            <FiShoppingBag size={18} /> Continue Shopping
          </Link>
          <Link to="/" className="flex-1 flex items-center justify-center gap-2 glass hover:border-white/30 text-white font-semibold py-3.5 rounded-full transition-all hover:scale-105">
            <FiHome size={18} /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
