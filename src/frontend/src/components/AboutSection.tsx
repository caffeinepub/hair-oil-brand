import { Card, CardContent } from '@/components/ui/card';

export function AboutSection() {
  const benefits = [
    {
      title: 'Strengthens Roots, Nourishes Scalp',
      description: 'Deep nourishment from root to tip for stronger, healthier hair'
    },
    {
      title: 'Prevents Early Greying of Hair',
      description: 'Natural herbs help maintain your hair\'s natural color'
    },
    {
      title: 'Promotes Hair Growth',
      description: 'Stimulates follicles for thicker, fuller hair'
    },
    {
      title: 'Controls Dryness & Enhances Shine',
      description: 'Locks in moisture for lustrous, silky hair'
    },
    {
      title: 'Suitable for Regular Use',
      description: 'Safe and effective for both men & women'
    }
  ];

  return (
    <section 
      id="about" 
      className="py-24 md:py-32 bg-cream relative"
      aria-label="About Kesh Amrit hair oil benefits and ingredients"
    >
      {/* Decorative Elements */}
      <div className="absolute top-12 left-12 w-20 h-20 opacity-15">
        <img 
          src="/assets/generated/lotus-icon.dim_150x150.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute bottom-12 right-12 w-20 h-20 opacity-15">
        <img 
          src="/assets/generated/lotus-icon.dim_150x150.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>

      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Product Image */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-vintage vintage-frame-thick">
              <img 
                src="/assets/IMG-20260221-WA0004(1)(1)(1)-2.jpg" 
                alt="Kesh Amrit ayurvedic hair oil bottle made with coconut oil, castor oil, and natural herbs" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <article className="order-1 lg:order-2 space-y-8">
            <div className="space-y-4">
              <div className="flex justify-start lg:justify-center mb-6">
                <img 
                  src="/assets/generated/lotus-icon.dim_150x150.png" 
                  alt="" 
                  className="h-16 w-16 object-contain"
                />
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-brown-dark">
                Premium Ayurvedic Hair Oil Benefits
              </h2>
              <p className="text-lg text-brown-dark/80 leading-relaxed">
                Kesh Amrit is a premium ayurvedic hair oil crafted with 100% Virgin Coconut Oil, 
                Castor Oil, Vitamin E, and a blend of essential ayurvedic herbs. Our authentic 
                herbal formula is free from mineral oil, parabens, and artificial colors.
              </p>
            </div>

            {/* Key Ingredients */}
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-semibold text-brown-dark">Natural Hair Care Ingredients</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <img 
                    src="/assets/generated/lotus-icon.dim_150x150.png" 
                    alt="" 
                    className="h-5 w-5 object-contain"
                  />
                  <span className="text-brown-dark/90">Virgin Coconut Oil</span>
                </div>
                <div className="flex items-center gap-2">
                  <img 
                    src="/assets/generated/lotus-icon.dim_150x150.png" 
                    alt="" 
                    className="h-5 w-5 object-contain"
                  />
                  <span className="text-brown-dark/90">Castor Oil</span>
                </div>
                <div className="flex items-center gap-2">
                  <img 
                    src="/assets/generated/lotus-icon.dim_150x150.png" 
                    alt="" 
                    className="h-5 w-5 object-contain"
                  />
                  <span className="text-brown-dark/90">Vitamin E</span>
                </div>
                <div className="flex items-center gap-2">
                  <img 
                    src="/assets/generated/lotus-icon.dim_150x150.png" 
                    alt="" 
                    className="h-5 w-5 object-contain"
                  />
                  <span className="text-brown-dark/90">Ayurvedic Herbs</span>
                </div>
              </div>
            </div>

            {/* Free From */}
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-semibold text-brown-dark">Free From</h3>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full bg-green-light/20 border border-green-dark/30 text-sm font-medium text-green-dark">
                  No Mineral Oil
                </span>
                <span className="px-4 py-2 rounded-full bg-green-light/20 border border-green-dark/30 text-sm font-medium text-green-dark">
                  No Parabens
                </span>
                <span className="px-4 py-2 rounded-full bg-green-light/20 border border-green-dark/30 text-sm font-medium text-green-dark">
                  No Artificial Colors
                </span>
              </div>
            </div>

            {/* Benefits Grid */}
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-semibold text-brown-dark">Hair Growth & Strengthening Benefits</h3>
              <div className="grid gap-4">
                {benefits.map((benefit, index) => (
                  <Card key={index} className="border-2 border-gold-dark/30 bg-cream-dark/50 vintage-frame">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <img 
                          src="/assets/generated/lotus-icon.dim_150x150.png" 
                          alt="" 
                          className="h-6 w-6 object-contain mt-1 flex-shrink-0"
                        />
                        <div>
                          <h4 className="font-semibold text-brown-dark mb-1">{benefit.title}</h4>
                          <p className="text-sm text-brown-dark/80">{benefit.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
