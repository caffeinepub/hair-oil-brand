import { useQuery } from '@tanstack/react-query';

// Mock Testimonial type since backend no longer has testimonials
interface Testimonial {
  id: bigint;
  customerName: string;
  review: string;
}

export function useTestimonials() {
  return useQuery<Testimonial[]>({
    queryKey: ['testimonials'],
    queryFn: async () => {
      // Return empty array since backend no longer has testimonial management
      // The UI will show a placeholder message
      return [];
    },
    enabled: true,
  });
}
