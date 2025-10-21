'use client';

import { SessionProvider } from 'next-auth/react';
import { CartProvider } from './contexts/CartContext';
import { AnimatePresence } from 'framer-motion';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <CartProvider>
        <AnimatePresence mode="wait">
          {children}
        </AnimatePresence>
      </CartProvider>
    </SessionProvider>
  );
} 