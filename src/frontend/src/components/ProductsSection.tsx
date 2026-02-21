import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, ShoppingBag } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';

export function ProductsSection() {
  const { data: products, isLoading, error } = useProducts();

  return (
    <section 
      id="products" 
      className="py-24 md:py-32 bg-cream-dark relative"
      aria-label="Kesh Amrit hair oil product catalog"
    >
      {/* Decorative Elements */}
      <div className="absolute top-12 right-12 w-20 h-20 opacity-15">
        <img 
          src="/assets/generated/lotus-icon.dim_150x150.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute bottom-12 left-12 w-20 h-20 opacity-15">
        <img 
          src="/assets/generated/lotus-icon.dim_150x150.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>

      <div className="container relative">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex justify-center mb-6">
            <img 
              src="/assets/generated/lotus-icon.dim_150x150.png" 
              alt="" 
              className="h-16 w-16 object-contain"
            />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-brown-dark">
            Pure Ayurvedic Hair Oil Products
          </h2>
          <p className="text-lg text-brown-dark/80 leading-relaxed">
            Discover our carefully curated selection of authentic ayurvedic hair oils, 
            each formulated with traditional wisdom and natural ingredients for healthy hair growth.
          </p>
        </div>

        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-gold-dark" />
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <p className="text-brown-dark/80">Unable to load products. Please try again later.</p>
          </div>
        )}

        {products && products.length === 0 && (
          <div className="text-center py-20 space-y-6">
            <div className="max-w-2xl mx-auto space-y-4">
              <h3 className="font-display text-3xl font-semibold text-brown-dark">
                Natural Hair Growth Oil Range
              </h3>
              <p className="text-lg text-brown-dark/80">
                Experience the authentic Kesh Amrit ayurvedic formula crafted with 100% Virgin Coconut Oil, 
                Castor Oil, Vitamin E & Essential Ayurvedic Herbs for natural hair care and hair strengthening.
              </p>
            </div>
            
            {/* Featured Product Images */}
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto pt-8">
              <article className="rounded-2xl overflow-hidden shadow-vintage vintage-frame-thick">
                <img 
                  src="/assets/IMG-20260221-WA0004(1)(1)(1)-2.jpg" 
                  alt="Kesh Amrit ayurvedic hair oil bottle - 100ml, 350ml, 500ml sizes for natural hair growth and strengthening" 
                  className="w-full h-auto object-cover"
                />
              </article>
              <article className="rounded-2xl overflow-hidden shadow-vintage vintage-frame-thick">
                <img 
                  src="/assets/generated/lifestyle-hair.dim_1200x800.png" 
                  alt="Beautiful healthy hair with Kesh Amrit herbal hair oil" 
                  className="w-full h-auto object-cover"
                />
              </article>
            </div>
          </div>
        )}

        {products && products.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card key={Number(product.id)} className="overflow-hidden border-2 border-gold-dark/40 bg-cream/80 backdrop-blur-sm hover:shadow-vintage transition-shadow vintage-frame">
                <div className="aspect-square overflow-hidden bg-cream-dark/30">
                  <img 
                    src={product.imageUrl || '/assets/IMG-20260221-WA0004(1)(1)(1)-2.jpg'} 
                    alt={`Kesh Amrit ayurvedic hair oil - ${product.name}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="font-display text-2xl text-brown-dark">{product.name}</CardTitle>
                  <CardDescription className="text-base leading-relaxed text-brown-dark/80">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-gold-dark">
                      ${(Number(product.price) / 100).toFixed(2)}
                    </span>
                    <span className="text-sm text-brown-dark/70">per bottle</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-gold-dark hover:bg-gold text-brown-dark border-2 border-brown-dark/20" size="lg">
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
