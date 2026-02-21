import { useMutation, useQueryClient } from '@tanstack/react-query';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export function useAddContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ContactFormData) => {
      // Backend no longer has contact form functionality
      // Simulate successful submission for UI purposes
      console.log('Contact form submission (client-side only):', data);
      
      // In a real implementation, this would send to an external service
      // or email API, but for now we just simulate success
      await new Promise(resolve => setTimeout(resolve, 1000));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
    },
  });
}
