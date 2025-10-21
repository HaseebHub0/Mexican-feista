'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import AnimatedSection from '@/app/components/AnimatedSection';
import { menuItems } from '@/app/data/menu';
import { useCart } from '@/app/contexts/CartContext';
import { useState } from 'react';
import SafeImage from '@/app/components/SafeImage';

type Params = {
  id: string;
};

export default function ProductPage() {
  const params = useParams<Params>();
  const router = useRouter();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  // Find the product from menuItems using the id from params
  const product = menuItems.find(item => item.id === params.id);
  
  // Find related products from the same category
  const relatedProducts = product 
    ? menuItems.filter(item => item.category === product.category && item.id !== params.id).slice(0, 3)
    : [];

  if (!product) {
    return (
      <div className="min-h-screen pt-24 bg-gradient-to-b from-orange-50 to-yellow-50">
        <div className="max-w-4xl mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl text-orange-600 mb-4">Product Not Found</h1>
          <Link href="/menu">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-orange-500 text-white px-6 py-3 rounded-full"
            >
              Back to Menu
            </motion.button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: parseFloat(product.price.replace('$', '')),
      quantity: quantity,
      image: product.image
    });
    router.push('/cart');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-yellow-50 pt-24">
      <AnimatedSection className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {/* Product Image */}
          <motion.div
            className="relative h-[400px] rounded-xl overflow-hidden"
            whileHover={{ scale: 1.02 }}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Product Details */}
          <div className="space-y-6">
            <h1 className="text-4xl font-bold text-orange-600">{product.name}</h1>
            <p className="text-3xl text-orange-500">{product.price}</p>
            <p className="text-gray-600">{product.description}</p>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-orange-600">Ingredients</h3>
              <ul className="list-disc list-inside text-gray-600">
                {product.ingredients?.map((ing: string) => (
                  <li key={ing}>{ing}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-gray-600">Spicy Level: {product.spicyLevel}</p>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                className="text-orange-500 hover:text-orange-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              <span className="text-xl font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(prev => prev + 1)}
                className="text-orange-500 hover:text-orange-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="bg-orange-500 text-white px-8 py-3 rounded-full text-lg"
            >
              Add to Cart
            </motion.button>
          </div>
        </motion.div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-orange-600 mb-8">Related Items</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((item) => (
                <Link key={item.id} href={`/product/${item.id}`}>
                  <motion.div
                    className="bg-white rounded-xl shadow-lg overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="relative h-48">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-orange-500">{item.name}</h3>
                      <p className="text-orange-600 font-bold">{item.price}</p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </AnimatedSection>
    </div>
  );
} 