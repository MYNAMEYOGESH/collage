import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ShoppingBag, Clock, Package, Truck, CheckCircle2, XCircle, Loader2, ChevronDown, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OrderItem {
  id: number;
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: number;
  customer_name: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  created_at: string;
}

export const CustomerDashboard: React.FC = () => {
  const { token, user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/customer/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [token]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock size={16} className="text-orange-500" />;
      case 'processing': return <Package size={16} className="text-blue-500" />;
      case 'shipped': return <Truck size={16} className="text-purple-500" />;
      case 'delivered': return <CheckCircle2 size={16} className="text-green-500" />;
      case 'cancelled': return <XCircle size={16} className="text-red-500" />;
      default: return null;
    }
  };

  if (loading) return <div className="p-12 text-center"><Loader2 className="animate-spin mx-auto text-gold" size={48} /></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-12">
        <h2 className="text-3xl font-serif text-stone-900">Welcome, {user?.name}</h2>
        <p className="text-stone-500 italic">Track your traditional treasures</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
        <div className="lg:col-span-3 space-y-6">
          <h3 className="text-xl font-serif text-stone-900 mb-4">Your Orders</h3>
          {orders.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-stone-100 text-center">
              <ShoppingBag size={48} className="mx-auto text-stone-200 mb-4" />
              <p className="text-stone-500 italic">You haven't placed any orders yet.</p>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden">
                <div 
                  className="p-6 flex flex-wrap items-center justify-between cursor-pointer hover:bg-stone-50 transition-colors"
                  onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                >
                  <div className="flex items-center space-x-6">
                    <div className="p-3 bg-cream rounded-2xl text-terracotta">
                      <ShoppingBag size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-stone-900">Order #{order.id}</h3>
                      <p className="text-sm text-stone-500">{new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-12">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-1">Total</p>
                      <p className="text-sm font-bold">₹{order.total.toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-1">Status</p>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(order.status)}
                        <span className="text-sm font-bold uppercase tracking-widest">{order.status}</span>
                      </div>
                    </div>
                    <div className={`transition-transform ${expandedOrder === order.id ? 'rotate-180' : ''}`}>
                      <ChevronDown size={20} className="text-stone-400" />
                    </div>
                  </div>
                </div>

                <AnimatePresence>
                  {expandedOrder === order.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-stone-50 overflow-hidden"
                    >
                      <div className="p-8 bg-stone-50/50">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-4">Order Items</h4>
                        <div className="space-y-4">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center bg-white p-4 rounded-xl border border-stone-100">
                              <div>
                                <p className="font-medium text-stone-900">{item.name}</p>
                                <p className="text-xs text-stone-500 italic">Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}</p>
                              </div>
                              <p className="font-bold text-stone-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-stone-900 text-white p-8 rounded-3xl shadow-xl">
            <h3 className="text-xl font-serif mb-6 flex items-center">
              <CreditCard className="mr-2 text-gold" size={24} />
              Payment Methods
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-white/10 rounded-xl border border-white/10">
                <p className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-1">Default Card</p>
                <p className="text-sm font-mono">•••• •••• •••• 4242</p>
              </div>
              <button className="w-full py-3 rounded-xl border border-white/20 text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">
                Add New Card
              </button>
            </div>
          </div>

          <div className="bg-gold/10 p-8 rounded-3xl border border-gold/20">
            <h3 className="text-lg font-serif text-stone-900 mb-2">Need Help?</h3>
            <p className="text-sm text-stone-600 italic mb-4">Contact our support team for any order queries.</p>
            <button className="text-terracotta font-bold text-sm hover:underline">Contact Support</button>
          </div>
        </div>
      </div>
    </div>
  );
};
