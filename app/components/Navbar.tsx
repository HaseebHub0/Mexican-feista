'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../contexts/CartContext';
import { useSession, signOut, signIn } from 'next-auth/react';
import NavLink from './NavLink';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { items } = useCart();
  const { data: session } = useSession();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-lg py-2' 
          : 'bg-gradient-to-b from-black/50 to-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/">
              <motion.div
                className={`font-lobster text-3xl ${
                  isScrolled ? 'text-primary' : 'text-white'
                }`}
                whileHover={{ scale: 1.05 }}
              >
                Mexican Fiesta
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <NavLink href="/" isScrolled={isScrolled}>Home</NavLink>
              <NavLink href="/menu" isScrolled={isScrolled}>Menu</NavLink>
              <NavLink href="/locations" isScrolled={isScrolled}>Locations</NavLink>
              <NavLink href="/about" isScrolled={isScrolled}>About</NavLink>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-6">
              {/* Cart Icon */}
              <Link href="/cart">
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg 
                    className={`w-6 h-6 transition-colors ${
                      isScrolled ? 'text-primary' : 'text-white'
                    }`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  {totalItems > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </motion.div>
              </Link>

              {/* User Profile / Login */}
              {session ? (
                <div className="relative group">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="cursor-pointer"
                  >
                    <img 
                      src={session.user?.image || '/default-avatar.png'} 
                      alt="Profile"
                      className="w-8 h-8 rounded-full"
                    />
                  </motion.div>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block">
                    <Link href="/profile">
                      <span className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100">
                        Profile
                      </span>
                    </Link>
                    <Link href="/orders">
                      <span className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100">
                        Orders
                      </span>
                    </Link>
                    <button
                      onClick={() => signOut()}
                      className="block w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => signIn()}
                  className={`px-4 py-2 rounded-full border-2 ${
                    isScrolled 
                      ? 'border-primary text-primary hover:bg-primary hover:text-white' 
                      : 'border-white text-white hover:bg-white hover:text-primary'
                  } transition-colors`}
                >
                  Sign In
                </button>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden"
              >
                <svg
                  className={`w-6 h-6 ${isScrolled ? 'text-primary' : 'text-white'}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="absolute right-0 top-0 h-full w-64 bg-white shadow-xl"
            >
              <div className="p-6 space-y-4">
                <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                  <span className="block text-lg text-primary hover:text-primary-dark">Home</span>
                </Link>
                <Link href="/menu" onClick={() => setIsMobileMenuOpen(false)}>
                  <span className="block text-lg text-primary hover:text-primary-dark">Menu</span>
                </Link>
                <Link href="/locations" onClick={() => setIsMobileMenuOpen(false)}>
                  <span className="block text-lg text-primary hover:text-primary-dark">Locations</span>
                </Link>
                <Link href="/about" onClick={() => setIsMobileMenuOpen(false)}>
                  <span className="block text-lg text-primary hover:text-primary-dark">About</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}