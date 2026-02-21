import { useState } from 'react';
import { Link, Outlet } from '@tanstack/react-router';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SiInstagram } from 'react-icons/si';
import { Heart } from 'lucide-react';

export function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      {/* Header */}
      <header 
        className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b-2 border-gold-dark/30 shadow-sm"
        aria-label="Main navigation"
      >
        <div className="container">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 rounded-full bg-gold/20 border-2 border-gold-dark p-1 group-hover:scale-105 transition-transform">
                <img 
                  src="/assets/IMG-20260221-WA0003(1)-1.jpg" 
                  alt="Kesh Amrit - Nectar for Healthy Hair" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="hidden sm:block">
                <div className="font-display text-2xl font-bold text-brown-dark">Kesh Amrit</div>
                <div className="text-xs text-brown-dark/70">केश अमृत</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation menu">
              <Link 
                to="/" 
                className="text-brown-dark hover:text-gold-dark transition-colors font-medium"
              >
                Home
              </Link>
              <Link 
                to="/order" 
                className="text-brown-dark hover:text-gold-dark transition-colors font-medium"
              >
                Order
              </Link>
              <Link 
                to="/contact" 
                className="text-brown-dark hover:text-gold-dark transition-colors font-medium"
              >
                Contact
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-brown-dark"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden py-4 border-t-2 border-gold-dark/30" aria-label="Mobile navigation menu">
              <div className="flex flex-col gap-4">
                <Link 
                  to="/" 
                  className="text-brown-dark hover:text-gold-dark transition-colors font-medium py-2"
                  onClick={toggleMenu}
                >
                  Home
                </Link>
                <Link 
                  to="/order" 
                  className="text-brown-dark hover:text-gold-dark transition-colors font-medium py-2"
                  onClick={toggleMenu}
                >
                  Order
                </Link>
                <Link 
                  to="/contact" 
                  className="text-brown-dark hover:text-gold-dark transition-colors font-medium py-2"
                  onClick={toggleMenu}
                >
                  Contact
                </Link>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main aria-label="Main content">
        <Outlet />
      </main>

      {/* Footer */}
      <footer 
        className="mt-auto bg-brown-dark text-cream py-12 border-t-4 border-gold-dark relative overflow-hidden"
        aria-label="Footer information"
      >
        {/* Decorative corner ornaments */}
        <div className="absolute top-4 left-4 w-16 h-16 opacity-10">
          <img 
            src="/assets/generated/corner-ornament.dim_200x200.png" 
            alt="" 
            className="w-full h-full object-contain"
          />
        </div>
        <div className="absolute bottom-4 right-4 w-16 h-16 opacity-10 transform scale-x-[-1] scale-y-[-1]">
          <img 
            src="/assets/generated/corner-ornament.dim_200x200.png" 
            alt="" 
            className="w-full h-full object-contain"
          />
        </div>

        <div className="container relative">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gold/20 border-2 border-gold p-1">
                  <img 
                    src="/assets/IMG-20260221-WA0003(1)-1.jpg" 
                    alt="" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <div className="font-display text-xl font-bold">Kesh Amrit</div>
                  <div className="text-sm text-cream/80">केश अमृत</div>
                </div>
              </div>
              <p className="text-cream/80 text-sm leading-relaxed">
                Premium Ayurvedic hair oil crafted with 100% natural ingredients for healthy, beautiful hair.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-semibold text-gold">Quick Links</h3>
              <nav className="flex flex-col gap-2">
                <Link to="/" className="text-cream/80 hover:text-gold transition-colors text-sm">
                  Home
                </Link>
                <Link to="/order" className="text-cream/80 hover:text-gold transition-colors text-sm">
                  Order Now
                </Link>
                <Link to="/contact" className="text-cream/80 hover:text-gold transition-colors text-sm">
                  Contact Us
                </Link>
              </nav>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-semibold text-gold">Connect With Us</h3>
              <div className="space-y-3">
                <p className="text-cream/80 text-sm">
                  Email: Keshamrit26@gmail.com
                </p>
                <a 
                  href="https://www.instagram.com/keshamrit26/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-cream/80 hover:text-gold transition-colors text-sm"
                >
                  <SiInstagram className="h-5 w-5" />
                  Follow us on Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-cream/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-cream/70">
            <p>© {new Date().getFullYear()} Kesh Amrit. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Built with <Heart className="h-4 w-4 text-gold fill-gold" /> using{' '}
              <a 
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'keshamrit')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
