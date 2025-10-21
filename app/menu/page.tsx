'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import { menuItems, menuCategories } from '../data/menu';
import SafeImage from '../components/SafeImage';
import Link from 'next/link';

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [spicyLevel, setSpicyLevel] = useState<string>('all');

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      // Category filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      
      // Search filter
      if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !item.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      
      // Price filter
      const price = parseFloat(item.price.replace('$', ''));
      if (priceRange === 'low' && price > 10) return false;
      if (priceRange === 'medium' && (price <= 10 || price > 20)) return false;
      if (priceRange === 'high' && price <= 20) return false;
      
      // Spicy level filter
      if (spicyLevel !== 'all' && item.spicyLevel !== spicyLevel) return false;

      return true;
    });
  }, [selectedCategory, searchQuery, priceRange, spicyLevel]);

  return (
    <div className="min-h-screen pt-24 bg-white">
      {/* Search and Filters */}
      <div className="sticky top-20 z-30 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="w-full md:w-1/3">
              <input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 rounded-full border focus:outline-none focus:border-orange-500"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4 w-full md:w-2/3 justify-end">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 rounded-full border focus:outline-none focus:border-orange-500"
              >
                <option value="All">All Categories</option>
                {menuCategories.map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>

              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as any)}
                className="px-4 py-2 rounded-full border focus:outline-none focus:border-orange-500"
              >
                <option value="all">All Prices</option>
                <option value="low">Under $10</option>
                <option value="medium">$10 - $20</option>
                <option value="high">Over $20</option>
              </select>

              <select
                value={spicyLevel}
                onChange={(e) => setSpicyLevel(e.target.value)}
                className="px-4 py-2 rounded-full border focus:outline-none focus:border-orange-500"
              >
                <option value="all">All Spicy Levels</option>
                <option value="None">Not Spicy</option>
                <option value="Mild">Mild</option>
                <option value="Medium">Medium</option>
                <option value="Hot">Hot</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {filteredItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <h3 className="text-2xl text-gray-600">No items found</h3>
              <p className="text-gray-500 mt-2">Try adjusting your filters</p>
            </motion.div>
          ) : (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  className="bg-white rounded-xl shadow-sm overflow-hidden group hover:shadow-md transition-shadow"
                >
                  <Link href={`/product/${item.id}`}>
                    <div className="relative h-48">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-medium text-gray-800">{item.name}</h3>
                        <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded-full text-sm">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">{item.category}</span>
                        <span className={`px-2 py-1 rounded-full ${
                          item.spicyLevel === 'Hot' ? 'bg-red-100 text-red-600' :
                          item.spicyLevel === 'Medium' ? 'bg-orange-100 text-orange-600' :
                          'bg-green-100 text-green-600'
                        }`}>
                          {item.spicyLevel}
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
} 