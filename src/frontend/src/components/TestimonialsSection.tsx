import { Card, CardContent } from '@/components/ui/card';
import { Quote, Loader2, Star } from 'lucide-react';
import { useTestimonials } from '../hooks/useTestimonials';

export function TestimonialsSection() {
  const { data: testimonials, isLoading, error } = useTestimonials();

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-muted/30">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Join thousands of satisfied customers who have transformed their hair 
            with our natural oils.
          </p>
        </div>

        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <p className="text-muted-foreground">Unable to load testimonials. Please try again later.</p>
          </div>
        )}

        {testimonials && testimonials.length === 0 && (
          <div className="text-center py-20">
            <p className="text-lg text-muted-foreground">
              Be the first to share your experience with Pure Essence!
            </p>
          </div>
        )}

        {testimonials && testimonials.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={Number(testimonial.id)} className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                    ))}
                  </div>
                  
                  <div className="relative">
                    <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/20" />
                    <p className="text-base text-foreground leading-relaxed pl-6">
                      {testimonial.review}
                    </p>
                  </div>
                  
                  <div className="pt-4 border-t border-border/50">
                    <p className="font-semibold text-foreground">{testimonial.customerName}</p>
                    <p className="text-sm text-muted-foreground">Verified Customer</p>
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

