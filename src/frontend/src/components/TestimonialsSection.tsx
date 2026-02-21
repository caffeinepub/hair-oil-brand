import { Card, CardContent } from '@/components/ui/card';
import { Quote, Loader2 } from 'lucide-react';
import { useTestimonials } from '../hooks/useTestimonials';

export function TestimonialsSection() {
  const { data: testimonials, isLoading, error } = useTestimonials();

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-cream relative">
      {/* Decorative Elements */}
      <div className="absolute top-8 left-8 w-24 h-24 opacity-10">
        <img 
          src="/assets/generated/corner-ornament.dim_200x200.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute bottom-8 right-8 w-24 h-24 opacity-10 transform scale-x-[-1] scale-y-[-1]">
        <img 
          src="/assets/generated/corner-ornament.dim_200x200.png" 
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
            What Our Customers Say
          </h2>
          <p className="text-lg text-brown-dark/80 leading-relaxed">
            Join thousands of satisfied customers who have transformed their hair 
            with Kesh Amrit's authentic Ayurvedic formula.
          </p>
        </div>

        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-gold-dark" />
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <p className="text-brown-dark/80">Unable to load testimonials. Please try again later.</p>
          </div>
        )}

        {testimonials && testimonials.length === 0 && (
          <div className="text-center py-20">
            <p className="text-lg text-brown-dark/80">
              Be the first to share your experience with Kesh Amrit!
            </p>
          </div>
        )}

        {testimonials && testimonials.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={Number(testimonial.id)} className="border-2 border-gold-dark/40 bg-cream-dark/50 backdrop-blur-sm vintage-frame">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <img 
                        key={i}
                        src="/assets/generated/lotus-icon.dim_150x150.png" 
                        alt="" 
                        className="h-5 w-5 object-contain"
                      />
                    ))}
                  </div>
                  
                  <div className="relative">
                    <Quote className="absolute -top-2 -left-2 h-8 w-8 text-gold-dark/30" />
                    <p className="text-base text-brown-dark leading-relaxed pl-6">
                      {testimonial.review}
                    </p>
                  </div>
                  
                  <div className="pt-4 border-t border-gold-dark/30">
                    <p className="font-semibold text-brown-dark">{testimonial.customerName}</p>
                    <p className="text-sm text-brown-dark/70">Verified Customer</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
