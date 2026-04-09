import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Menu, X, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount }) => {
  const { user, logout, isAdmin, isEmployee, isCustomer } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-cream/80 backdrop-blur-md border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-serif font-bold text-terracotta tracking-tight">
              Sanskriti Boutique
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/products" className="text-stone-700 hover:text-terracotta transition-colors font-medium">Shop</Link>
            
            <Link to="/cart" className="relative text-stone-700 hover:text-terracotta">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-terracotta text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            {user && (
              <Link to="/wishlist" className="text-stone-700 hover:text-terracotta transition-colors">
                <Heart size={24} />
              </Link>
            )}

            {user ? (
              <>
                {isAdmin() && (
                  <>
                    <Link to="/admin/dashboard" className="text-gold font-semibold">Admin Panel</Link>
                    <Link to="/admin/products" className="text-stone-700 hover:text-terracotta transition-colors font-medium">Catalog</Link>
                  </>
                )}
                {isEmployee() && (
                  <>
                    <Link to="/employee/dashboard" className="text-gold font-semibold">Employee Panel</Link>
                    <Link to="/admin/products" className="text-stone-700 hover:text-terracotta transition-colors font-medium">Catalog</Link>
                  </>
                )}
                {isCustomer() && <Link to="/customer/dashboard" className="text-gold font-semibold">My Orders</Link>}
                <div className="flex items-center space-x-4 border-l border-gold/30 pl-8">
                  <span className="text-sm text-stone-500">Namaste, {user.name}</span>
                  <button onClick={handleLogout} className="text-stone-700 hover:text-terracotta">
                    <LogOut size={20} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-6">
                <Link to="/login" className="flex items-center space-x-2 text-stone-700 hover:text-terracotta">
                  <User size={20} />
                  <span className="font-medium">Login</span>
                </Link>
                <Link to="/register" className="bg-stone-900 text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-terracotta transition-colors">
                  Join Us
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            {!user && (
              <Link to="/cart" className="relative text-stone-700">
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-terracotta text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-stone-700">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-cream border-b border-gold/20 py-4 px-6 space-y-4">
          <Link to="/products" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Shop</Link>
          <Link to="/cart" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Cart ({cartCount})</Link>
          {user && <Link to="/wishlist" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Wishlist</Link>}
          {user ? (
            <>
              {isAdmin() && <Link to="/admin/dashboard" className="block text-gold font-semibold" onClick={() => setIsMenuOpen(false)}>Admin Panel</Link>}
              {isEmployee() && <Link to="/employee/dashboard" className="block text-gold font-semibold" onClick={() => setIsMenuOpen(false)}>Employee Panel</Link>}
              {isCustomer() && <Link to="/customer/dashboard" className="block text-gold font-semibold" onClick={() => setIsMenuOpen(false)}>My Orders</Link>}
              <div className="pt-4 border-t border-gold/20">
                <p className="text-sm text-stone-500 mb-2">Logged in as {user.name}</p>
                <button onClick={handleLogout} className="flex items-center space-x-2 text-terracotta font-medium">
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-4 pt-4 border-t border-gold/20">
              <Link to="/login" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Login</Link>
              <Link to="/register" className="block text-lg font-medium text-terracotta" onClick={() => setIsMenuOpen(false)}>Join Us</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};
