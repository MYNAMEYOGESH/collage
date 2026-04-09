import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image_url: string;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  updateQuantity: (id: number, delta: number) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
}

export const Cart: React.FC<CartProps> = ({ items, updateQuantity, removeItem, clearCart }) => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = React.useState(false);
  const [orderSuccess, setOrderSuccess] = React.useState(false);
  const [customerName, setCustomerName] = React.useState('');

  useEffect(() => {
    if (user) {
      setCustomerName(user.name);
    }
  }, [user]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName) return;

    setIsCheckingOut(true);
    try {
      const headers: any = { 'Content-Type': 'application/json' };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          customer_name: customerName,
          items: items.map(i => ({ id: i.id, name: i.name, quantity: i.quantity, price: i.price })),
          total: subtotal
        })
      });

      if (res.ok) {
        setOrderSuccess(true);
        clearCart();
      }
    } catch (err) {
      console.error('Checkout failed', err);
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-3xl shadow-xl border border-gold/20"
        >
          <CheckCircle2 size={80} className="text-green-500 mx-auto mb-6" />
          <h2 className="text-4xl font-serif text-stone-900 mb-4">Order Placed!</h2>
          <p className="text-stone-600 mb-8 italic">Namaste, {customerName}. Your order has been received and is being processed with care.</p>
          <button
            onClick={() => navigate('/products')}
            className="bg-terracotta text-white px-8 py-3 rounded-full hover:bg-stone-900 transition-colors uppercase tracking-widest font-bold text-sm"
          >
            Continue Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="mb-8 flex justify-center">
          <div className="p-8 bg-gold/10 rounded-full">
            <ShoppingBag size={64} className="text-gold" />
          </div>
        </div>
        <h2 className="text-3xl font-serif text-stone-900 mb-4">Your cart is empty</h2>
        <p className="text-stone-500 mb-10 italic">Looks like you haven't added any treasures to your cart yet.</p>
        <Link
          to="/products"
          className="inline-flex items-center space-x-2 bg-terracotta text-white px-8 py-3 rounded-full hover:bg-stone-900 transition-colors uppercase tracking-widest font-bold text-sm"
        >
          <ArrowLeft size={18} />
          <span>Start Shopping</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-4xl font-serif text-stone-900 mb-12">Shopping Bag</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center space-x-6 bg-white p-6 rounded-2xl border border-gold/10 shadow-sm"
              >
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-serif text-stone-900 mb-1">{item.name}</h3>
                  <p className="text-stone-500 text-sm mb-4">₹{item.price.toLocaleString('en-IN')}</p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border border-gold/30 rounded-full px-2 py-1">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:text-terracotta transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:text-terracotta transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-stone-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-stone-900">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          <div className="flex justify-between items-center pt-6">
            <button
              onClick={clearCart}
              className="text-stone-500 hover:text-terracotta text-sm font-medium underline underline-offset-4"
            >
              Clear Shopping Bag
            </button>
            <Link to="/products" className="text-terracotta font-medium flex items-center space-x-2">
              <ArrowLeft size={16} />
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl border border-gold/20 shadow-lg sticky top-32">
            <h3 className="text-2xl font-serif text-stone-900 mb-6">Order Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="border-t border-gold/20 pt-4 flex justify-between text-xl font-bold text-stone-900">
                <span>Total</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <form onSubmit={handleCheckout} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Customer Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl border border-gold/20 focus:outline-none focus:ring-2 focus:ring-gold/50 bg-cream/30"
                />
              </div>
              <button
                type="submit"
                disabled={isCheckingOut}
                className="w-full bg-terracotta text-white py-4 rounded-full hover:bg-stone-900 transition-colors uppercase tracking-widest font-bold text-sm disabled:bg-stone-300"
              >
                {isCheckingOut ? 'Processing...' : 'Place Order'}
              </button>
            </form>
            <p className="mt-6 text-[10px] text-stone-400 text-center uppercase tracking-[0.2em]">
              Secure Checkout • No Payment Required
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
