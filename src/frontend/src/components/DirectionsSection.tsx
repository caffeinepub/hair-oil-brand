import { Card, CardContent } from '@/components/ui/card';

export function DirectionsSection() {
  const steps = [
    {
      number: '1',
      title: 'Prepare',
      description: 'Take adequate amount of Kesh Amrit oil in a bowl. Gently warm the oil for better absorption.'
    },
    {
      number: '2',
      title: 'Apply',
      description: 'Part your hair into sections. Apply the ayurvedic oil to your scalp using your fingertips.'
    },
    {
      number: '3',
      title: 'Massage',
      description: 'Massage gently in circular motions for 5-10 minutes to stimulate blood circulation and promote natural hair growth.'
    },
    {
      number: '4',
      title: 'Wait',
      description: 'Leave the herbal oil on for at least 1-2 hours or overnight for deep nourishment.'
    },
    {
      number: '5',
      title: 'Wash',
      description: 'Wash your hair with a mild shampoo. For best results, use 2-3 times per week.'
    }
  ];

  return (
    <section 
      id="directions" 
      className="py-24 md:py-32 bg-cream relative"
      aria-label="How to use Kesh Amrit hair oil directions"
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
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex justify-center mb-6">
            <img 
              src="/assets/generated/lotus-icon.dim_150x150.png" 
              alt="" 
              className="h-16 w-16 object-contain"
            />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-brown-dark">
            How to Use Kesh Amrit Ayurvedic Hair Oil
          </h2>
          <p className="text-lg text-brown-dark/80 leading-relaxed">
            Follow these simple steps to get the most out of your natural hair care routine with our traditional ayurvedic formula.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {steps.map((step) => (
            <Card key={step.number} className="border-2 border-gold-dark/30 bg-cream-dark/50 vintage-frame hover:shadow-vintage transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold-dark/20 border-2 border-gold-dark flex items-center justify-center">
                    <span className="text-2xl font-bold text-brown-dark">{step.number}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-brown-dark">{step.title}</h3>
                </div>
                <p className="text-brown-dark/80 leading-relaxed">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Storage Instructions */}
        <Card className="max-w-3xl mx-auto border-2 border-gold-dark/40 bg-gradient-to-br from-gold/10 to-gold-dark/10 vintage-frame-thick">
          <CardContent className="p-8 space-y-4">
            <div className="flex items-start gap-4">
              <img 
                src="/assets/generated/lotus-icon.dim_150x150.png" 
                alt="" 
                className="h-12 w-12 object-contain flex-shrink-0"
              />
              <div className="space-y-3">
                <h3 className="font-display text-2xl font-semibold text-brown-dark">
                  Storage Instructions
                </h3>
                <ul className="space-y-2 text-brown-dark/80">
                  <li className="flex items-start gap-2">
                    <span className="text-gold-dark mt-1">•</span>
                    <span>Store in a cool, dry place away from direct sunlight</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-dark mt-1">•</span>
                    <span>Keep the bottle tightly closed when not in use</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-dark mt-1">•</span>
                    <span>Use within 12 months of opening for best results</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-dark mt-1">•</span>
                    <span>Keep out of reach of children</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
