import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { useEffect } from 'react';

export function HeroSection() {
  useEffect(() => {
    // Set page title for homepage
    document.title = 'Kesh Amrit - Pure Ayurvedic Hair Oil | Nectar for Healthy Hair';
    
    // Set canonical URL
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (existingCanonical) {
      existingCanonical.setAttribute('href', 'https://keshamrit.com/');
    } else {
      const canonical = document.createElement('link');
      canonical.rel = 'canonical';
      canonical.href = 'https://keshamrit.com/';
      document.head.appendChild(canonical);
    }
    
    return () => {
      // Cleanup canonical on unmount
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.remove();
      }
    };
  }, []);

  return (
    <section 
      className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-b from-cream via-cream-dark/30 to-cream overflow-hidden"
      aria-label="Hero banner introducing Kesh Amrit Ayurvedic hair oil product"
    >
      {/* Decorative corner ornaments */}
      <div className="absolute top-8 left-8 w-24 h-24 opacity-30">
        <img 
          src="/assets/generated/corner-ornament.dim_200x200.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute top-8 right-8 w-24 h-24 opacity-30 transform scale-x-[-1]">
        <img 
          src="/assets/generated/corner-ornament.dim_200x200.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute bottom-8 left-8 w-24 h-24 opacity-30 transform scale-y-[-1]">
        <img 
          src="/assets/generated/corner-ornament.dim_200x200.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute bottom-8 right-8 w-24 h-24 opacity-30 transform scale-x-[-1] scale-y-[-1]">
        <img 
          src="/assets/generated/corner-ornament.dim_200x200.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>

      {/* Floating lotus decorations */}
      <div className="absolute top-1/4 left-1/4 w-16 h-16 opacity-10 animate-pulse">
        <img 
          src="/assets/generated/lotus-icon.dim_150x150.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute bottom-1/3 right-1/4 w-20 h-20 opacity-10 animate-pulse" style={{ animationDelay: '1s' }}>
        <img 
          src="/assets/generated/lotus-icon.dim_150x150.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Logo Badge */}
          <div className="flex justify-center mb-8">
            <div className="relative p-4 rounded-full bg-gold/20 border-2 border-gold-dark shadow-vintage">
              <img 
                src="/assets/IMG-20260221-WA0003(1)-1.jpg" 
                alt="Kesh Amrit - Nectar for Healthy Hair" 
                className="h-24 w-24 object-contain"
              />
            </div>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-brown-dark">
              Kesh Amrit - Pure Ayurvedic Hair Oil
            </h1>
            <h2 className="font-serif text-2xl md:text-3xl text-brown">
              केश अमृत
            </h2>
            <p className="text-xl md:text-2xl text-gold-dark font-medium">
              Nectar for Healthy Hair
            </p>
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-brown-dark/80 max-w-2xl mx-auto leading-relaxed">
            Experience the ancient wisdom of Ayurveda with our premium natural hair oil, 
            crafted from 100% pure ingredients including coconut oil, castor oil, and traditional herbal extracts to nourish, strengthen, and revitalize your hair naturally.
          </p>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link to="/order">
              <Button 
                size="lg" 
                className="bg-gold-dark hover:bg-gold text-brown-dark border-2 border-brown-dark/20 shadow-vintage text-lg px-8 py-6 group"
              >
                Order Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 pt-12">
            <div className="flex items-center gap-2 px-4 py-2 bg-green-light/20 rounded-full border border-green-dark/30">
              <img 
                src="/assets/generated/lotus-icon.dim_150x150.png" 
                alt="" 
                className="h-5 w-5 object-contain"
              />
              <span className="text-sm font-medium text-green-dark">100% Natural</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-light/20 rounded-full border border-green-dark/30">
              <img 
                src="/assets/generated/lotus-icon.dim_150x150.png" 
                alt="" 
                className="h-5 w-5 object-contain"
              />
              <span className="text-sm font-medium text-green-dark">Ayurvedic Formula</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-light/20 rounded-full border border-green-dark/30">
              <img 
                src="/assets/generated/lotus-icon.dim_150x150.png" 
                alt="" 
                className="h-5 w-5 object-contain"
              />
              <span className="text-sm font-medium text-green-dark">No Chemicals</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
