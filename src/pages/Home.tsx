import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/ethnic/1920/1080" 
            alt="Ethnic Wear" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/80 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="flex items-center space-x-2 text-gold mb-4">
              <Star size={16} fill="currentColor" />
              <span className="uppercase tracking-[0.2em] text-xs font-bold">Timeless Traditions</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif text-stone-900 leading-[0.9] mb-8">
              Sanskriti <br />
              <span className="text-terracotta italic">Boutique</span>
            </h1>
            <p className="text-lg text-stone-600 mb-10 leading-relaxed max-w-lg">
              Discover the elegance of traditional Indian ethnic wear. From handwoven silk sarees to designer lehengas, we bring you the finest craftsmanship.
            </p>
            <Link 
              to="/products" 
              className="inline-flex items-center space-x-3 bg-terracotta text-white px-8 py-4 rounded-full hover:bg-stone-900 transition-all group"
            >
              <span className="font-semibold uppercase tracking-wider">Shop Collection</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-stone-900 text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Sarees', img: 'saree', desc: 'Handpicked Banarasi & Kanjeevaram' },
              { title: 'Lehengas', img: 'lehenga', desc: 'Bridal & Occasion Wear' },
              { title: 'Suits', img: 'suit', desc: 'Elegant Anarkalis & Shararas' }
            ].map((cat, i) => (
              <motion.div 
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="aspect-square overflow-hidden rounded-xl mb-6 relative">
                  <img 
                    src={`https://picsum.photos/seed/${cat.img}/800/1200`} 
                    alt={cat.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-stone-900/20 group-hover:bg-stone-900/40 transition-colors"></div>
                </div>
                <h3 className="text-2xl font-serif mb-2">{cat.title}</h3>
                <p className="text-stone-400 text-sm italic">{cat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
