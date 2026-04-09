import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Loader2, AlertCircle, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  image_url: string;
}

interface ProductsProps {
  addToCart: (product: Product) => void;
}

export const Products: React.FC<ProductsProps> = ({ addToCart }) => {
  const { token, user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Failed to fetch products');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError('Could not load products. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const fetchWishlist = async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/wishlist', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setWishlistIds(data.map((p: any) => p.id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const toggleWishlist = async (productId: number) => {
    if (!token) return;
    const isWishlisted = wishlistIds.includes(productId);
    try {
      const res = await fetch(isWishlisted ? `/api/wishlist/${productId}` : '/api/wishlist', {
        method: isWishlisted ? 'DELETE' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: isWishlisted ? undefined : JSON.stringify({ product_id: productId })
      });
      if (res.ok) {
        setWishlistIds(prev => 
          isWishlisted ? prev.filter(id => id !== productId) : [...prev, productId]
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
    if (token) fetchWishlist();
  }, [token]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <Loader2 className="animate-spin text-gold" size={48} />
        <p className="text-stone-500 font-serif italic">Curating our collection...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-terracotta space-y-4">
        <AlertCircle size={48} />
        <p className="font-medium">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4">Our Collection</h2>
        <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
        <p className="text-stone-600 max-w-xl mx-auto italic">
          Each piece is a testament to India's rich textile heritage, crafted with passion and precision.
        </p>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gold/10"
          >
            <div className="aspect-square overflow-hidden relative">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-cream/90 backdrop-blur-sm text-terracotta text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-gold/20">
                  {product.category}
                </span>
              </div>
              {token && (
                <div className="absolute top-4 right-4">
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`p-2 rounded-full backdrop-blur-sm transition-all shadow-lg ${
                      wishlistIds.includes(product.id)
                        ? 'bg-terracotta text-white'
                        : 'bg-white/90 text-stone-400 hover:text-terracotta'
                    }`}
                  >
                    <Heart size={18} fill={wishlistIds.includes(product.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>
              )}
              {product.stock <= 5 && product.stock > 0 && (
                <div className={`absolute ${token ? 'top-14' : 'top-4'} right-4`}>
                  <span className="bg-red-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    Low Stock
                  </span>
                </div>
              )}
              {product.stock === 0 && (
                <div className="absolute inset-0 bg-stone-900/60 flex items-center justify-center">
                  <span className="text-white font-serif text-xl italic">Sold Out</span>
                </div>
              )}
            </div>

            <div className="p-6">
              <h3 className="text-lg font-serif text-stone-900 mb-2 group-hover:text-terracotta transition-colors">
                {product.name}
              </h3>
              <p className="text-stone-500 text-sm line-clamp-2 mb-4 italic">
                {product.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-medium text-stone-900">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <button
                  onClick={() => addToCart(product)}
                  disabled={product.stock === 0}
                  className="p-3 rounded-full bg-stone-900 text-white hover:bg-terracotta disabled:bg-stone-300 disabled:cursor-not-allowed transition-colors"
                >
                  <ShoppingBag size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
