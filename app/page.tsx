'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import AnimatedSection from './components/AnimatedSection';
import SafeImage from './components/SafeImage';
import { menuCategories } from './data/menu';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFFAF5]">
      {/* Hero Section */}
      <section className="h-[90vh] relative overflow-hidden">
        <Image
          src="/images/mexican-hero.jpg"
          alt="Mexican cuisine"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30" />
        <div className="absolute inset-0 mexican-pattern opacity-30" />
        <div className="relative z-10 h-full flex items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto px-4"
          >
            <h1 className="text-7xl md:text-8xl text-white mb-6 font-amatic">
              ¡Bienvenidos!
            </h1>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-poppins font-light">
              Experience the authentic flavors of Mexico in every bite
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/menu">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mexican-btn w-full sm:w-auto"
                >
                  View Our Menu
                </motion.button>
              </Link>
              <Link href="/reservations">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mexican-btn-outline w-full sm:w-auto"
                >
                  Make a Reservation
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Special Offers */}
      <AnimatedSection className="py-16 mexican-pattern">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">Today's Specials</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {specialOffers.map((offer) => (
              <motion.div
                key={`offer-${offer.id}`}
                whileHover={{ y: -10 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="relative h-48">
                  <Image
                    src={offer.image}
                    alt={offer.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full">
                    {offer.discount}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-3xl font-amatic text-primary mb-2">{offer.name}</h3>
                  <p className="text-gray-600 mb-4 font-poppins">{offer.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-primary font-poppins font-bold text-xl">{offer.price}</span>
                    <Link href={`/menu/${offer.id}`}>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="mexican-btn"
                      >
                        Order Now
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Popular Categories */}
      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">Popular Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link href={`/menu#${category.id}`} key={`category-${category.id}`}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative rounded-xl overflow-hidden group cursor-pointer"
                >
                  <div className="relative h-48">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  </div>
                  <h3 className="absolute bottom-4 left-4 text-white text-2xl font-amatic">
                    {category.name}
                  </h3>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}

const specialOffers = [
  {
    id: 'combo-familiar',
    name: "Combo Familiar",
    description: "Perfect for family sharing! Includes tacos, enchiladas, and quesadillas",
    price: "$39.99",
    discount: "20% OFF",
    image: "/images/specials/combo-familiar.jpg"
  },
  {
    id: 'taco-tuesday',
    name: "Taco Tuesday",
    description: "Get 3 authentic street tacos with your choice of meat",
    price: "$12.99",
    discount: "15% OFF",
    image: "/images/specials/taco-tuesday.jpg"
  },
  {
    id: 'fiesta-bundle',
    name: "Fiesta Bundle",
    description: "Nachos, guacamole, and your choice of 2 main dishes",
    price: "$29.99",
    discount: "25% OFF",
    image: "/images/specials/fiesta-bundle.jpg"
  }
];

const categories = [
  {
    id: "tacos",
    name: "Tacos",
    image: "/images/categories/tacos.jpg"
  },
  {
    id: "enchiladas",
    name: "Enchiladas",
    image: "/images/categories/enchiladas.jpg"
  },
  {
    id: "burritos",
    name: "Burritos",
    image: "/images/categories/burritos.jpg"
  },
  {
    id: "desserts",
    name: "Desserts",
    image: "/images/categories/desserts.jpg"
  }
];