import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { QUERY_KEYS } from "../constants/api";
import { addComment, deleteComment, getComments } from "../services/comments";

// Hook for fetching comments
export function useComments(articleId: string) {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.COMMENTS, articleId],
    queryFn: ({ pageParam = 1 }) => getComments(articleId, pageParam),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.meta;
      return page < totalPages ? page + 1 : undefined;
    },
    initialPageParam: 1,
    enabled: !!articleId,
  });
}

// Hook for adding a comment
export function useAddComment(articleId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      content,
      parentId,
    }: {
      content: string;
      parentId?: string;
    }) => addComment(articleId, content, parentId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.COMMENTS, articleId],
      });
    },
  });
}

// Hook for deleting a comment
export function useDeleteComment(articleId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: string) => deleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.COMMENTS, articleId],
      });
    },
  });
}
