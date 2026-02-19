import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '@/hooks/useActor';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import type { Order, Time, OrderType } from '@/backend';

// Base query key for all orders-related queries
const ORDERS_QUERY_KEY = ['orders'] as const;

function getOrdersQueryKey(from: Time | null, to: Time | null, orderType: OrderType | null) {
  return [
    ...ORDERS_QUERY_KEY,
    from?.toString() ?? 'null',
    to?.toString() ?? 'null',
    orderType ?? 'all',
  ];
}

export function useOrders(
  from: Time | null = null,
  to: Time | null = null,
  orderType: OrderType | null = null
) {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();

  // Check if user is authenticated (not anonymous)
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  return useQuery<Order[]>({
    queryKey: getOrdersQueryKey(from, to, orderType),
    queryFn: async () => {
      if (!actor) return [];
      return actor.findByDateRangeAndType(from, to, orderType);
    },
    enabled: !!actor && !isFetching && isAuthenticated,
    retry: false, // Don't retry on authorization failures
  });
}

export function useAddOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      timestamp,
      amount,
      orderType,
    }: {
      timestamp: bigint;
      amount: bigint;
      orderType: OrderType;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addOrder(timestamp, amount, orderType);
    },
    onSuccess: () => {
      // Invalidate all orders queries to ensure all views update
      queryClient.invalidateQueries({ queryKey: ORDERS_QUERY_KEY });
      
      // Refetch all active queries immediately to update the UI without manual refresh
      queryClient.refetchQueries({ queryKey: ORDERS_QUERY_KEY, type: 'active' });
    },
  });
}

export function useDeleteOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (orderId: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.deleteOrder(orderId);
    },
    onSuccess: () => {
      // Invalidate all orders queries to ensure all views update
      queryClient.invalidateQueries({ queryKey: ORDERS_QUERY_KEY });
      
      // Refetch all active queries immediately to update the UI without manual refresh
      queryClient.refetchQueries({ queryKey: ORDERS_QUERY_KEY, type: 'active' });
    },
  });
}
