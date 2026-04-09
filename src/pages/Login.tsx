import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        login(data.token, data.user);
        if (data.user.role === 'admin') {
          navigate('/admin/dashboard');
        } else if (data.user.role === 'employee') {
          navigate('/employee/dashboard');
        } else {
          navigate('/customer/dashboard');
        }
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-gold/20 overflow-hidden"
      >
        <div className="bg-stone-900 py-10 px-8 text-center">
          <h2 className="text-3xl font-serif text-cream mb-2">Staff Login</h2>
          <p className="text-stone-400 text-sm italic">Access the Sanskriti Boutique Management System</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center space-x-3 text-sm border border-red-100">
              <AlertCircle size={20} />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-stone-500 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@sanskriti.com"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gold/10 focus:outline-none focus:ring-2 focus:ring-gold/50 bg-cream/20 transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-stone-500 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gold/10 focus:outline-none focus:ring-2 focus:ring-gold/50 bg-cream/20 transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-terracotta text-white py-4 rounded-2xl hover:bg-stone-900 transition-all uppercase tracking-widest font-bold text-sm shadow-lg shadow-terracotta/20 flex items-center justify-center space-x-2 disabled:bg-stone-300"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <span>Sign In</span>
            )}
          </button>

          <div className="text-center pt-4">
            <p className="text-xs text-stone-400 italic">
              Forgot password? Please contact your administrator.
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
