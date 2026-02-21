import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { ProductSize } from '../backend';

interface AddOrderParams {
  customerName: string;
  customerAddress: string;
  contactNumber: string;
  productSize: ProductSize;
  quantity: bigint;
}

export function useAddOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: AddOrderParams) => {
      if (!actor) {
        throw new Error('Backend actor not initialized');
      }

      const orderId = await actor.addOrder(
        params.customerName,
        params.customerAddress,
        params.contactNumber,
        params.productSize,
        params.quantity
      );

      return orderId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bogoStatus'] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}
