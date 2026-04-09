import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { Cart } from './pages/Cart';
import { Login } from './pages/Login';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { EmployeeList } from './pages/admin/EmployeeList';
import { ProductManager } from './pages/admin/ProductManager';
import { OrdersView } from './pages/admin/OrdersView';
import { EmployeeDashboard } from './pages/employee/EmployeeDashboard';
import { Register } from './pages/Register';
import { CustomerDashboard } from './pages/customer/CustomerDashboard';
import { Wishlist } from './pages/Wishlist';

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  image_url: string;
}

interface CartItem extends Product {
  quantity: number;
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar cartCount={cartCount} />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products addToCart={addToCart} />} />
              <Route path="/cart" element={<Cart items={cart} updateQuantity={updateQuantity} removeItem={removeItem} clearCart={clearCart} />} />
              <Route path="/wishlist" element={<ProtectedRoute><Wishlist addToCart={addToCart} /></ProtectedRoute>} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Admin Routes */}
              <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><Navigate to="/admin/dashboard" /></ProtectedRoute>} />
              <Route path="/admin/dashboard" element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/employees" element={<ProtectedRoute requiredRole="admin"><EmployeeList /></ProtectedRoute>} />
              <Route path="/admin/products" element={<ProtectedRoute requiredRole={['admin', 'employee']}><ProductManager /></ProtectedRoute>} />
              <Route path="/admin/orders" element={<ProtectedRoute requiredRole="admin"><OrdersView /></ProtectedRoute>} />

              {/* Employee Routes */}
              <Route path="/employee" element={<ProtectedRoute requiredRole="employee"><Navigate to="/employee/dashboard" /></ProtectedRoute>} />
              <Route path="/employee/dashboard" element={<ProtectedRoute requiredRole="employee"><EmployeeDashboard /></ProtectedRoute>} />
              <Route path="/employee/orders" element={<ProtectedRoute requiredRole="employee"><OrdersView /></ProtectedRoute>} />

              {/* Customer Routes */}
              <Route path="/customer" element={<ProtectedRoute requiredRole="customer"><Navigate to="/customer/dashboard" /></ProtectedRoute>} />
              <Route path="/customer/dashboard" element={<ProtectedRoute requiredRole="customer"><CustomerDashboard /></ProtectedRoute>} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <footer className="bg-stone-900 text-stone-500 py-12 border-t border-gold/10">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <p className="font-serif text-xl text-cream mb-4">Sanskriti Boutique</p>
              <p className="text-sm italic mb-8">Preserving heritage, one thread at a time.</p>
              <div className="flex justify-center space-x-8 text-xs uppercase tracking-widest font-bold">
                <Link to="/" className="hover:text-gold transition-colors">Home</Link>
                <Link to="/products" className="hover:text-gold transition-colors">Collection</Link>
                <Link to="/login" className="hover:text-gold transition-colors">Staff Portal</Link>
              </div>
              <p className="mt-12 text-[10px] uppercase tracking-[0.3em]">© 2026 Sanskriti Boutique • All Rights Reserved</p>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}
