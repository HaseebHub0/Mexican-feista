import { Providers } from './providers';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Analytics from './components/Analytics';
import Notifications from './components/Notifications';
import CustomCursor from './components/CustomCursor';
import { Inter, Lobster } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });
const lobster = Lobster({ 
  weight: '400',
  subsets: ['latin'],
  variable: '--font-lobster',
});

export const metadata = {
  title: 'Mexican Fiesta - Authentic Mexican Cuisine',
  description: 'Experience the authentic taste of Mexico with our traditional dishes, fresh ingredients, and warm hospitality.',
  keywords: 'Mexican food, restaurant, tacos, burritos, authentic cuisine',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} ${lobster.variable}`}>
        <Providers>
          <CustomCursor />
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow relative">
              <div className="fixed inset-0 pointer-events-none opacity-5 bg-gradient-to-b from-orange-50 to-yellow-50" />
              {children}
            </main>
            <Footer />
          </div>
          <Notifications />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}