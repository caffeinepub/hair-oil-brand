import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, MapPin, Clock, Send, Loader2 } from 'lucide-react';
import { SiInstagram } from 'react-icons/si';
import { useAddContact } from '../hooks/useContacts';
import { toast } from 'sonner';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const submitContact = useAddContact();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      await submitContact.mutateAsync(formData);
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section 
      className="py-24 md:py-32 bg-cream relative min-h-screen"
      aria-label="Contact form and information"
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
            Contact Us - Kesh Amrit Customer Support
          </h2>
          <p className="text-lg text-brown-dark/80 leading-relaxed">
            Have questions about our ayurvedic hair oil? We're here to help with your natural hair care journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="border-2 border-gold-dark/40 bg-cream-dark/50 vintage-frame-thick">
            <CardHeader>
              <CardTitle className="font-display text-2xl text-brown-dark">Send us a Message</CardTitle>
              <CardDescription className="text-brown-dark/70">
                Fill out the form below and we'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-brown-dark" aria-label="Your name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="border-gold-dark/30 focus:border-gold-dark"
                    required
                    aria-label="Enter your name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-brown-dark" aria-label="Your email address">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="border-gold-dark/30 focus:border-gold-dark"
                    required
                    aria-label="Enter your email address"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-brown-dark" aria-label="Your message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    className="border-gold-dark/30 focus:border-gold-dark min-h-[150px]"
                    required
                    aria-label="Enter your message"
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-gold-dark hover:bg-gold text-brown-dark border-2 border-brown-dark/20 shadow-vintage"
                  size="lg"
                  disabled={submitContact.isPending}
                >
                  {submitContact.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="border-2 border-gold-dark/40 bg-cream-dark/50 vintage-frame">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold-dark/20 border-2 border-gold-dark flex items-center justify-center">
                    <Mail className="h-6 w-6 text-brown-dark" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brown-dark mb-2">Email Us</h3>
                    <a 
                      href="mailto:Keshamrit26@gmail.com"
                      className="text-brown-dark/80 hover:text-gold-dark transition-colors"
                    >
                      Keshamrit26@gmail.com
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-gold-dark/40 bg-cream-dark/50 vintage-frame">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold-dark/20 border-2 border-gold-dark flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-brown-dark" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brown-dark mb-2">Location</h3>
                    <p className="text-brown-dark/80">
                      Serving customers across India with authentic Ayurvedic hair care products
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-gold-dark/40 bg-cream-dark/50 vintage-frame">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold-dark/20 border-2 border-gold-dark flex items-center justify-center">
                    <Clock className="h-6 w-6 text-brown-dark" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brown-dark mb-2">Business Hours</h3>
                    <div className="text-brown-dark/80 space-y-1">
                      <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-gold-dark/40 bg-gradient-to-br from-gold/10 to-gold-dark/10 vintage-frame">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold-dark/20 border-2 border-gold-dark flex items-center justify-center">
                    <SiInstagram className="h-6 w-6 text-brown-dark" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brown-dark mb-2">Follow Us</h3>
                    <a 
                      href="https://www.instagram.com/keshamrit26/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-brown-dark/80 hover:text-gold-dark transition-colors"
                    >
                      @keshamrit26 on Instagram
                    </a>
                    <p className="text-sm text-brown-dark/70 mt-2">
                      Stay updated with hair care tips and product updates
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
