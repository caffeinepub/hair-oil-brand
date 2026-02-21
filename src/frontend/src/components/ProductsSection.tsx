import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, ShoppingBag } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';

export function ProductsSection() {
  const { data: products, isLoading, error } = useProducts();

  return (
    <section id="products" className="py-24 md:py-32">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Our Premium Collection
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Discover our carefully curated selection of natural hair oils, 
            each formulated to address specific hair care needs.
          </p>
        </div>

        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <p className="text-muted-foreground">Unable to load products. Please try again later.</p>
          </div>
        )}

        {products && products.length === 0 && (
          <div className="text-center py-20 space-y-6">
            <div className="max-w-2xl mx-auto space-y-4">
              <h3 className="font-display text-3xl font-semibold text-foreground">
                Coming Soon
              </h3>
              <p className="text-lg text-muted-foreground">
                We're preparing our exclusive collection of premium hair oils. 
                Check back soon to discover our natural formulations.
              </p>
            </div>
            
            {/* Featured Product Images */}
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto pt-8">
              <div className="rounded-2xl overflow-hidden shadow-soft">
                <img 
                  src="/assets/generated/product-main.dim_800x800.png" 
                  alt="Premium hair oil product" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-soft">
                <img 
                  src="/assets/generated/lifestyle-hair.dim_1200x800.png" 
                  alt="Beautiful healthy hair" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        )}

        {products && products.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card key={Number(product.id)} className="overflow-hidden border-border/50 hover:shadow-soft transition-shadow">
                <div className="aspect-square overflow-hidden bg-muted/30">
                  <img 
                    src={product.imageUrl || '/assets/generated/product-main.dim_800x800.png'} 
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="font-display text-2xl">{product.name}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-primary">
                      ${(Number(product.price) / 100).toFixed(2)}
                    </span>
                    <span className="text-sm text-muted-foreground">per bottle</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" size="lg">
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

