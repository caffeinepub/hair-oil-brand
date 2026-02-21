import { Card, CardContent } from '@/components/ui/card';

export function DirectionsSection() {
  const steps = [
    'Gently massage into scalp and hair',
    'Leave for 30-60 mins or overnight',
    'Wash with mild shampoo',
    'Use 2-3 times a week'
  ];

  return (
    <section id="directions" className="py-24 md:py-32 bg-cream relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-32 h-32">
          <img 
            src="/assets/generated/corner-ornament.dim_200x200.png" 
            alt="" 
            className="w-full h-full object-contain"
          />
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 transform scale-x-[-1]">
          <img 
            src="/assets/generated/corner-ornament.dim_200x200.png" 
            alt="" 
            className="w-full h-full object-contain"
          />
        </div>
        <div className="absolute bottom-0 left-0 w-32 h-32 transform scale-y-[-1]">
          <img 
            src="/assets/generated/corner-ornament.dim_200x200.png" 
            alt="" 
            className="w-full h-full object-contain"
          />
        </div>
        <div className="absolute bottom-0 right-0 w-32 h-32 transform scale-x-[-1] scale-y-[-1]">
          <img 
            src="/assets/generated/corner-ornament.dim_200x200.png" 
            alt="" 
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      <div className="container relative">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <div className="flex justify-center mb-6">
              <img 
                src="/assets/generated/lotus-icon.dim_150x150.png" 
                alt="" 
                className="h-16 w-16 object-contain"
              />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-brown-dark">
              How to Use
            </h2>
            <p className="text-lg text-brown-dark/80 leading-relaxed max-w-2xl mx-auto">
              Follow these simple steps for best results
            </p>
          </div>

          {/* Directions Card */}
          <Card className="border-2 border-gold-dark/40 bg-cream-dark/50 backdrop-blur-sm shadow-vintage vintage-frame-thick mb-8">
            <CardContent className="p-8 md:p-12">
              <div className="flex items-center gap-3 mb-8">
                <img 
                  src="/assets/generated/lotus-icon.dim_150x150.png" 
                  alt="" 
                  className="h-8 w-8 object-contain"
                />
                <h3 className="font-display text-2xl md:text-3xl font-bold text-brown-dark">
                  Directions
                </h3>
              </div>
              
              <div className="space-y-6">
                {steps.map((step, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-dark/20 border-2 border-gold-dark/40 flex items-center justify-center">
                      <span className="font-display text-lg font-bold text-brown-dark">
                        {index + 1}
                      </span>
                    </div>
                    <p className="text-lg text-brown-dark/90 leading-relaxed pt-1.5">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Storage Instructions Card */}
          <Card className="border-2 border-green-dark/40 bg-green-light/10 backdrop-blur-sm shadow-vintage vintage-frame">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <img 
                  src="/assets/generated/lotus-icon.dim_150x150.png" 
                  alt="" 
                  className="h-8 w-8 object-contain flex-shrink-0 mt-1"
                />
                <div>
                  <h3 className="font-display text-xl font-bold text-brown-dark mb-3">
                    Storage Instructions
                  </h3>
                  <p className="text-lg text-brown-dark/90 leading-relaxed">
                    Store in a cool, dry place away from sunlight
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
