import { useQuery } from '@tanstack/react-query';

// Mock Product type since backend no longer has products
interface Product {
  id: bigint;
  name: string;
  description: string;
  price: bigint;
  imageUrl: string;
}

export function useProducts() {
  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      // Return empty array since backend no longer has product management
      // The UI will show the static product showcase instead
      return [];
    },
    enabled: true,
  });
}
