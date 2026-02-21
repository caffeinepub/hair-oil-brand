import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useBOGOStatus() {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['bogoStatus'],
    queryFn: async () => {
      if (!actor) {
        throw new Error('Backend actor not initialized');
      }

      const status = await actor.getBOGOStatus();
      return status;
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000, // Refetch every 30 seconds to keep count updated
  });
}
