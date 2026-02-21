import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { OrderedProduct, Order } from '../backend';

interface AddOrderParams {
  customerName: string;
  customerAddress: string;
  contactNumber: string;
  orderedProducts: OrderedProduct[];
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
        params.orderedProducts
      );

      return orderId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bogoStatus'] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

export function useGetOrder(orderId: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Order | null>({
    queryKey: ['order', orderId.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getOrder(orderId);
    },
    enabled: !!actor && !isFetching,
  });
}
