import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Product, Note, Batch } from '../backend';
import type { Principal } from '@icp-sdk/core/principal';

export function useGetAllProducts() {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllNotes() {
  const { actor, isFetching } = useActor();
  return useQuery<Note[]>({
    queryKey: ['notes'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllNotes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllBatches() {
  const { actor, isFetching } = useActor();
  return useQuery<Batch[]>({
    queryKey: ['batches'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBatches();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePurchaseItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      userId,
      itemId,
      itemType,
      amount,
    }: {
      userId: Principal;
      itemId: bigint;
      itemType: string;
      amount: bigint;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.purchaseItem(userId, itemId, itemType, amount);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['purchases'] });
    },
  });
}
