import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, MapPin, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useAddContact } from '../hooks/useContacts';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const addContactMutation = useAddContact();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    try {
      await addContactMutation.mutateAsync(formData);
      setIsSubmitted(true);
      toast.success('Thank you! We\'ll get back to you soon.');
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
        setIsSubmitted(false);
      }, 3000);
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      content: 'Keshamrit26@gmail.com',
      link: 'mailto:Keshamrit26@gmail.com'
    },
    {
      icon: MapPin,
      title: 'Location',
      content: 'India'
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-cream-dark relative">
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
            Get in Touch
          </h2>
          <p className="text-lg text-brown-dark/80 leading-relaxed">
            Have questions about Kesh Amrit? We'd love to hear from you. 
            Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="border-2 border-gold-dark/40 bg-cream/80 backdrop-blur-sm vintage-frame">
            <CardHeader>
              <CardTitle className="font-display text-2xl text-brown-dark">Send us a Message</CardTitle>
              <CardDescription className="text-brown-dark/70">
                Fill out the form below and we'll get back to you within 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="flex justify-center">
                    <CheckCircle2 className="h-16 w-16 text-green-dark" />
                  </div>
                  <h3 className="text-xl font-semibold text-brown-dark">Message Sent!</h3>
                  <p className="text-brown-dark/80">
                    Thank you for contacting us. We'll respond shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-brown-dark">Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={addContactMutation.isPending}
                      className="border-gold-dark/40 bg-cream focus:border-gold-dark"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-brown-dark">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      disabled={addContactMutation.isPending}
                      className="border-gold-dark/40 bg-cream focus:border-gold-dark"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-brown-dark">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us how we can help you..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      disabled={addContactMutation.isPending}
                      className="border-gold-dark/40 bg-cream focus:border-gold-dark resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={addContactMutation.isPending}
                    className="w-full bg-gold-dark hover:bg-gold text-brown-dark border-2 border-brown-dark/20"
                  >
                    {addContactMutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Mail className="mr-2 h-5 w-5" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="font-display text-2xl font-semibold text-brown-dark mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <Card key={index} className="border-2 border-gold-dark/40 bg-cream/80 backdrop-blur-sm vintage-frame">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-full bg-gold/20 border-2 border-gold-dark/40">
                            <Icon className="h-6 w-6 text-gold-dark" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-brown-dark mb-1">{info.title}</h4>
                            {info.link ? (
                              <a 
                                href={info.link}
                                className="text-brown-dark/80 hover:text-gold-dark transition-colors"
                              >
                                {info.content}
                              </a>
                            ) : (
                              <p className="text-brown-dark/80">{info.content}</p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            <Card className="border-2 border-gold-dark/40 bg-cream/80 backdrop-blur-sm vintage-frame">
              <CardHeader>
                <CardTitle className="font-display text-xl text-brown-dark">Business Hours</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-brown-dark/80">
                  <span>Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between text-brown-dark/80">
                  <span>Saturday</span>
                  <span className="font-medium">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between text-brown-dark/80">
                  <span>Sunday</span>
                  <span className="font-medium">Closed</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
