import { useEffect } from 'react';
import { OrderPage as OrderPageComponent } from '../components/OrderPage';

export function OrderPage() {
  useEffect(() => {
    // Set page title for order page
    document.title = 'Order Kesh Amrit Hair Oil | Buy Ayurvedic Hair Growth Oil Online';
    
    // Set canonical URL
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (existingCanonical) {
      existingCanonical.setAttribute('href', 'https://keshamrit.com/order');
    } else {
      const canonical = document.createElement('link');
      canonical.rel = 'canonical';
      canonical.href = 'https://keshamrit.com/order';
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
    <main aria-label="Order Kesh Amrit hair oil products">
      <OrderPageComponent />
    </main>
  );
}
