'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  isScrolled: boolean;
}

export default function NavLink({ href, children, isScrolled }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link href={href}>
      <motion.span
        className={`relative ${
          isScrolled ? 'text-primary' : 'text-white'
        } hover:text-primary transition-colors`}
        whileHover={{ scale: 1.05 }}
      >
        {children}
        {isActive && (
          <motion.span
            className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
            layoutId="underline"
          />
        )}
      </motion.span>
    </Link>
  );
} 