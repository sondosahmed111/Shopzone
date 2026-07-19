import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { FiLock, FiCreditCard, FiCheck } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const steps = ['Shipping', 'Payment', 'Review']

export default function CheckoutPage() {
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const { items, totalPrice, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [shipping, setShipping] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'US',
  })

  const [payment, setPayment] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })

  const shippingCost = totalPrice > 50 ? 0 : 9.99
  const tax = totalPrice * 0.08
  const grand = totalPrice + shippingCost + tax

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (step < 2) { setStep(s => s + 1); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500)) // Simulate API call
    clearCart()
    navigate('/order-success')
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center text-center px-4">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl text-white font-bold mb-4">Your cart is empty</h2>
        <Link to="/products" className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-3 rounded-full transition-colors">
          Shop Now
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-black text-white mb-8">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                i < step ? 'bg-green-500 text-white' : i === step ? 'bg-primary-600 text-white' : 'bg-white/10 text-gray-400'
              }`}>
                {i < step ? <FiCheck size={14} /> : i + 1}
              </div>
              <span className={`text-sm font-medium ${i === step ? 'text-white' : 'text-gray-500'}`}>{s}</span>
              {i < steps.length - 1 && <div className={`w-12 h-px mx-2 ${i < step ? 'bg-green-500' : 'bg-white/10'}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-6">
              {/* Step 0: Shipping */}
              {step === 0 && (
                <div className="space-y-4">
                  <h2 className="text-white font-bold text-lg mb-4">Shipping Information</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 text-xs mb-1.5">First Name</label>
                      <input required value={shipping.firstName} onChange={e => setShipping({...shipping, firstName: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500" />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-xs mb-1.5">Last Name</label>
                      <input required value={shipping.lastName} onChange={e => setShipping({...shipping, lastName: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-400 text-xs mb-1.5">Email</label>
                    <input required type="email" value={shipping.email} onChange={e => setShipping({...shipping, email: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500" />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-xs mb-1.5">Phone</label>
                    <input required type="tel" value={shipping.phone} onChange={e => setShipping({...shipping, phone: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500" />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-xs mb-1.5">Address</label>
                    <input required value={shipping.address} onChange={e => setShipping({...shipping, address: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-gray-400 text-xs mb-1.5">City</label>
                      <input required value={shipping.city} onChange={e => setShipping({...shipping, city: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500" />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-xs mb-1.5">State</label>
                      <input required value={shipping.state} onChange={e => setShipping({...shipping, state: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500" />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-xs mb-1.5">ZIP</label>
                      <input required value={shipping.zip} onChange={e => setShipping({...shipping, zip: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500" />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 1: Payment */}
              {step === 1 && (
                <div className="space-y-4">
                  <h2 className="text-white font-bold text-lg mb-4">Payment Details</h2>
                  <div className="flex items-center gap-2 glass rounded-xl p-3 mb-4">
                    <FiLock size={16} className="text-green-400" />
                    <span className="text-gray-300 text-sm">Your payment info is encrypted and secure.</span>
                  </div>
                  <div>
                    <label className="block text-gray-400 text-xs mb-1.5">Cardholder Name</label>
                    <input required value={payment.cardName} onChange={e => setPayment({...payment, cardName: e.target.value})}
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500" />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-xs mb-1.5">Card Number</label>
                    <div className="relative">
                      <FiCreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input required value={payment.cardNumber} onChange={e => setPayment({...payment, cardNumber: e.target.value})}
                        placeholder="1234 5678 9012 3456" maxLength={19}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 text-xs mb-1.5">Expiry Date</label>
                      <input required value={payment.expiry} onChange={e => setPayment({...payment, expiry: e.target.value})}
                        placeholder="MM/YY" maxLength={5}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500" />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-xs mb-1.5">CVV</label>
                      <input required value={payment.cvv} onChange={e => setPayment({...payment, cvv: e.target.value})}
                        placeholder="•••" maxLength={4} type="password"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500" />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Review */}
              {step === 2 && (
                <div>
                  <h2 className="text-white font-bold text-lg mb-4">Review Your Order</h2>
                  <div className="space-y-3 mb-6">
                    {items.map(item => (
                      <div key={item.id} className="flex gap-3 items-center">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm font-medium truncate">{item.name}</p>
                          <p className="text-gray-400 text-xs">Qty: {item.quantity}</p>
                        </div>
                        <span className="text-white font-semibold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="glass rounded-xl p-4 text-sm space-y-1">
                    <p className="text-gray-400">Ship to: <span className="text-white">{shipping.firstName} {shipping.lastName}, {shipping.city}</span></p>
                    <p className="text-gray-400">Card: <span className="text-white">•••• {payment.cardNumber.slice(-4) || '****'}</span></p>
                  </div>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                {step > 0 && (
                  <button type="button" onClick={() => setStep(s => s - 1)}
                    className="flex-1 glass hover:border-white/30 text-white font-semibold py-3.5 rounded-full transition-all">
                    Back
                  </button>
                )}
                <button type="submit" disabled={loading}
                  className="flex-1 bg-primary-600 hover:bg-primary-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-full transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary-500/30 flex items-center justify-center gap-2">
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </span>
                  ) : step === 2 ? 'Place Order' : 'Continue'}
                </button>
              </div>
            </form>
          </div>

          {/* Order summary */}
          <div>
            <div className="glass rounded-2xl p-6 sticky top-28">
              <h3 className="text-white font-bold mb-4">Order Summary</h3>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between"><span className="text-gray-400">Subtotal</span><span className="text-white">${totalPrice.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Shipping</span><span className={shippingCost === 0 ? 'text-green-400' : 'text-white'}>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Tax</span><span className="text-white">${tax.toFixed(2)}</span></div>
              </div>
              <div className="border-t border-white/10 pt-4">
                <div className="flex justify-between">
                  <span className="text-white font-bold">Total</span>
                  <span className="text-white font-black text-lg">${grand.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
