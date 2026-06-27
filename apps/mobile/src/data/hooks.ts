import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Emotion, PipelineRequest } from '@ananta/types';
import { useRepositories } from './container';
import { queryKeys } from '../lib/queryClient';

/** Feature data hooks — thin React Query wrappers over the repositories. */

export function useDashboard() {
  const repos = useRepositories();
  return useQuery({ queryKey: queryKeys.dashboard, queryFn: () => repos.dashboard.get() });
}

export function useSetMood() {
  const repos = useRepositories();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (mood: Emotion) => repos.dashboard.setMood(mood),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.dashboard }),
  });
}

export function useDailyWisdom() {
  const repos = useRepositories();
  return useQuery({ queryKey: queryKeys.wisdomToday, queryFn: () => repos.wisdom.today() });
}

export function useConversations() {
  const repos = useRepositories();
  return useQuery({ queryKey: queryKeys.conversations, queryFn: () => repos.chat.listConversations() });
}

export function useMessages(conversationId: string | null) {
  const repos = useRepositories();
  return useQuery({
    queryKey: queryKeys.messages(conversationId ?? 'new'),
    queryFn: () => (conversationId ? repos.chat.getMessages(conversationId) : Promise.resolve([])),
    enabled: conversationId !== null,
  });
}

export function useSendMessage() {
  const repos = useRepositories();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: PipelineRequest) => repos.chat.send(input),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: queryKeys.messages(res.conversationId) });
      qc.invalidateQueries({ queryKey: queryKeys.conversations });
    },
  });
}

export function useJournal() {
  const repos = useRepositories();
  return useQuery({ queryKey: queryKeys.journal, queryFn: () => repos.journal.list() });
}

export function useCreateJournalEntry() {
  const repos = useRepositories();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: Parameters<typeof repos.journal.create>[0]) => repos.journal.create(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.journal }),
  });
}

export function useMeditations() {
  const repos = useRepositories();
  return useQuery({ queryKey: queryKeys.meditations, queryFn: () => repos.meditation.list() });
}

export function useJourneyStats() {
  const repos = useRepositories();
  return useQuery({ queryKey: queryKeys.stats, queryFn: () => repos.user.stats() });
}
