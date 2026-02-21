import { ReactNode, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, Outlet } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { SiInstagram } from 'react-icons/si';

interface LayoutProps {
  children?: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b-2 border-gold-dark bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/90 ornate-border-top">
        <div className="absolute top-0 left-4 w-12 h-12 opacity-40">
          <img 
            src="/assets/generated/corner-ornament.dim_200x200.png" 
            alt="" 
            className="w-full h-full object-contain"
          />
        </div>
        <div className="absolute top-0 right-4 w-12 h-12 opacity-40 transform scale-x-[-1]">
          <img 
            src="/assets/generated/corner-ornament.dim_200x200.png" 
            alt="" 
            className="w-full h-full object-contain"
          />
        </div>
        <div className="container flex h-24 items-center justify-between relative">
          <Link to="/" className="flex items-center gap-4" onClick={closeMenu}>
            <img 
              src="/assets/IMG-20260221-WA0003(1)-1.jpg" 
              alt="Kesh Amrit Logo - Golden oil droplet with hair silhouette, lotus base, radiant crown, and bilingual text" 
              className="h-16 w-16 object-contain"
            />
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-brown-dark">
                Kesh Amrit
              </h1>
              <p className="text-sm text-brown font-serif">केश अमृत</p>
            </div>
          </Link>

          {/* Hamburger Menu Button */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-green-light/20 rounded-full border border-green-dark/30">
              <img 
                src="/assets/generated/lotus-icon.dim_150x150.png" 
                alt="" 
                className="h-5 w-5 object-contain"
              />
              <span className="text-sm font-medium text-green-dark hidden sm:inline">100% Ayurvedic</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMenu}
              className="text-brown-dark hover:text-gold-dark hover:bg-gold/10"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-brown-dark/20 backdrop-blur-sm z-40"
              onClick={closeMenu}
            />
            
            {/* Menu Panel */}
            <nav className="absolute top-full right-0 w-full sm:w-80 bg-cream border-b-2 border-l-2 border-gold-dark shadow-vintage z-50 vintage-frame">
              <div className="p-6 space-y-2">
                <Link 
                  to="/" 
                  className="block px-4 py-3 text-lg font-medium text-brown-dark hover:text-gold-dark hover:bg-gold/10 rounded-lg transition-colors"
                  onClick={closeMenu}
                >
                  Home
                </Link>
                <Link 
                  to="/" 
                  hash="about"
                  className="block px-4 py-3 text-lg font-medium text-brown-dark hover:text-gold-dark hover:bg-gold/10 rounded-lg transition-colors"
                  onClick={closeMenu}
                >
                  About
                </Link>
                <Link 
                  to="/" 
                  hash="products"
                  className="block px-4 py-3 text-lg font-medium text-brown-dark hover:text-gold-dark hover:bg-gold/10 rounded-lg transition-colors"
                  onClick={closeMenu}
                >
                  Products
                </Link>
                <Link 
                  to="/order" 
                  className="block px-4 py-3 text-lg font-medium text-brown-dark hover:text-gold-dark hover:bg-gold/10 rounded-lg transition-colors"
                  onClick={closeMenu}
                >
                  Order
                </Link>
                <Link 
                  to="/contact" 
                  className="block px-4 py-3 text-lg font-medium text-brown-dark hover:text-gold-dark hover:bg-gold/10 rounded-lg transition-colors"
                  onClick={closeMenu}
                >
                  Contact
                </Link>
              </div>
            </nav>
          </>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children || <Outlet />}
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-gold-dark bg-brown-light/10 ornate-border-bottom relative">
        <div className="absolute bottom-0 left-4 w-12 h-12 opacity-40 transform scale-y-[-1]">
          <img 
            src="/assets/generated/corner-ornament.dim_200x200.png" 
            alt="" 
            className="w-full h-full object-contain"
          />
        </div>
        <div className="absolute bottom-0 right-4 w-12 h-12 opacity-40 transform scale-x-[-1] scale-y-[-1]">
          <img 
            src="/assets/generated/corner-ornament.dim_200x200.png" 
            alt="" 
            className="w-full h-full object-contain"
          />
        </div>
        <div className="container py-12 relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src="/assets/IMG-20260221-WA0003(1)-1.jpg" 
                  alt="Kesh Amrit Logo - Golden oil droplet with hair silhouette, lotus base, radiant crown, and bilingual text" 
                  className="h-12 w-12 object-contain"
                />
                <div>
                  <span className="font-display text-2xl font-bold text-brown-dark">Kesh Amrit</span>
                  <p className="text-sm text-brown font-serif">केश अमृत</p>
                </div>
              </div>
              <p className="text-sm text-brown-dark/80 mb-4">
                Authentic Ayurvedic hair oil crafted with nature's finest ingredients for healthy, beautiful hair.
              </p>
              <div className="flex items-center gap-4">
                <a 
                  href="https://www.instagram.com/keshamrit26?utm_source=qr&igsh=MTl1ODM4MW44cTZsbA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gold/20 hover:bg-gold/40 text-brown-dark hover:text-gold-dark transition-all duration-300 border border-gold-dark/30 hover:border-gold-dark"
                  aria-label="Visit our Instagram page"
                >
                  <SiInstagram className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-brown-dark mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-brown-dark/80">
                <li><Link to="/" hash="about" className="hover:text-gold-dark transition-colors">About Us</Link></li>
                <li><Link to="/" hash="directions" className="hover:text-gold-dark transition-colors">How to Use</Link></li>
                <li><Link to="/" hash="products" className="hover:text-gold-dark transition-colors">Our Products</Link></li>
                <li><Link to="/order" className="hover:text-gold-dark transition-colors">Order Now</Link></li>
                <li><Link to="/" hash="testimonials" className="hover:text-gold-dark transition-colors">Testimonials</Link></li>
                <li><Link to="/contact" className="hover:text-gold-dark transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-brown-dark mb-4">Our Promise</h3>
              <ul className="space-y-2 text-sm text-brown-dark/80">
                <li className="flex items-center gap-2">
                  <img 
                    src="/assets/generated/lotus-icon.dim_150x150.png" 
                    alt="" 
                    className="h-4 w-4 object-contain"
                  />
                  100% Virgin Coconut Oil
                </li>
                <li className="flex items-center gap-2">
                  <img 
                    src="/assets/generated/lotus-icon.dim_150x150.png" 
                    alt="" 
                    className="h-4 w-4 object-contain"
                  />
                  Free from Mineral Oil
                </li>
                <li className="flex items-center gap-2">
                  <img 
                    src="/assets/generated/lotus-icon.dim_150x150.png" 
                    alt="" 
                    className="h-4 w-4 object-contain"
                  />
                  No Parabens or Artificial Colours
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gold-dark/30 text-center text-sm text-brown-dark/80">
            <p>© {currentYear} Kesh Amrit. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
