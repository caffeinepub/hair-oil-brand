import { useEffect } from 'react';
import { ContactSection } from '../components/ContactSection';

export function ContactPage() {
  useEffect(() => {
    // Set page title for contact page
    document.title = 'Contact Us | Kesh Amrit Ayurvedic Hair Oil';
    
    // Set canonical URL
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (existingCanonical) {
      existingCanonical.setAttribute('href', 'https://keshamrit.com/contact');
    } else {
      const canonical = document.createElement('link');
      canonical.rel = 'canonical';
      canonical.href = 'https://keshamrit.com/contact';
      document.head.appendChild(canonical);
    }
    
    return () => {
      // Cleanup canonical on unmount
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.remove();
      }
    };
  }, []);

  return (
    <main aria-label="Contact Kesh Amrit customer support">
      <ContactSection />
    </main>
  );
}
