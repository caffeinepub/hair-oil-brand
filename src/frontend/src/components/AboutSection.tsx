import { Card, CardContent } from '@/components/ui/card';
import { Leaf, Droplets, Sparkles, Heart } from 'lucide-react';

export function AboutSection() {
  const benefits = [
    {
      icon: Leaf,
      title: 'Natural Ingredients',
      description: 'Pure botanical extracts from coconut, argan, and precious herbs'
    },
    {
      icon: Droplets,
      title: 'Deep Nourishment',
      description: 'Penetrates deeply to restore moisture and vitality from root to tip'
    },
    {
      icon: Sparkles,
      title: 'Visible Results',
      description: 'Stronger, shinier, and healthier hair in just weeks'
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Handcrafted in small batches with care and dedication'
    }
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-muted/30">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-soft">
              <img 
                src="/assets/generated/ingredients.dim_1000x667.png" 
                alt="Natural hair oil ingredients including coconut, argan, and herbs" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                Nature's Gift for Your Hair
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Pure Essence, we believe in the power of nature. Our hair oils are 
                carefully formulated using time-honored recipes and the finest organic 
                ingredients sourced from around the world.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Each bottle is a blend of precious oils like coconut, argan, and jojoba, 
                enriched with botanical extracts that have nourished hair for centuries. 
                We never compromise on quality or purity.
              </p>
            </div>

            {/* Benefits Grid */}
            <div className="grid sm:grid-cols-2 gap-6 pt-4">
              {benefits.map((benefit, index) => (
                <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-6 space-y-3">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

