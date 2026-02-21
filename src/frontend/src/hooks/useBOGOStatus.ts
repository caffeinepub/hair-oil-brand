import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useBOGOStatus() {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['bogoStatus'],
    queryFn: async () => {
      if (!actor) return null;
      const status = await actor.getPromotionStatus();
      return {
        remaining: status.remaining,
        bogoLimit: status.promotionLimit,
      };
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000,
  });
}
