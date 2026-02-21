import { ReactNode } from 'react';
import { Leaf, Heart } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'hair-oil-brand';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-20 items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/generated/logo.dim_400x400.png" 
              alt="Hair Oil Brand Logo" 
              className="h-12 w-12 object-contain"
            />
            <div>
              <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                Pure Essence
              </h1>
              <p className="text-xs text-muted-foreground">Natural Hair Care</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              About
            </a>
            <a href="#products" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              Products
            </a>
            <a href="#testimonials" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              Reviews
            </a>
            <a href="#contact" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2 text-primary">
            <Leaf className="h-5 w-5" />
            <span className="text-sm font-medium hidden sm:inline">100% Natural</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img 
                  src="/assets/generated/logo.dim_400x400.png" 
                  alt="Pure Essence Logo" 
                  className="h-10 w-10 object-contain"
                />
                <span className="font-display text-xl font-semibold">Pure Essence</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Crafted with nature's finest ingredients for healthy, beautiful hair.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#about" className="hover:text-foreground transition-colors">About Us</a></li>
                <li><a href="#products" className="hover:text-foreground transition-colors">Our Products</a></li>
                <li><a href="#testimonials" className="hover:text-foreground transition-colors">Testimonials</a></li>
                <li><a href="#contact" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Our Promise</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Leaf className="h-4 w-4 text-primary" />
                  100% Natural Ingredients
                </li>
                <li className="flex items-center gap-2">
                  <Leaf className="h-4 w-4 text-primary" />
                  Cruelty-Free & Vegan
                </li>
                <li className="flex items-center gap-2">
                  <Leaf className="h-4 w-4 text-primary" />
                  Sustainably Sourced
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} Pure Essence. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Built with <Heart className="h-4 w-4 text-destructive fill-destructive" /> using{' '}
              <a 
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:text-foreground transition-colors"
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

