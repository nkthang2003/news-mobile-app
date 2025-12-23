import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "../constants/api";
import {
  addFavorite,
  getFavorites,
  removeFavorite,
} from "../services/favorites";
import { useFavoritesStore } from "../stores/favoritesStore";
import type { ArticleListItem } from "../types";

// Hook for fetching user's favorites
export function useFavorites() {
  const setFavorites = useFavoritesStore((state) => state.setFavorites);

  return useQuery({
    queryKey: [QUERY_KEYS.FAVORITES],
    queryFn: async () => {
      const response = await getFavorites();
      const articles = response.data.map((fav) => fav.article);
      setFavorites(articles);
      return response;
    },
  });
}

// Hook for adding to favorites
export function useAddFavorite() {
  const queryClient = useQueryClient();
  const addToStore = useFavoritesStore((state) => state.addFavorite);

  return useMutation({
    mutationFn: ({
      articleId,
      article,
    }: {
      articleId: string;
      article: ArticleListItem;
    }) => addFavorite(articleId),
    onSuccess: (_, { article }) => {
      addToStore(article);
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.FAVORITES] });
    },
  });
}

// Hook for removing from favorites
export function useRemoveFavorite() {
  const queryClient = useQueryClient();
  const removeFromStore = useFavoritesStore((state) => state.removeFavorite);

  return useMutation({
    mutationFn: (articleId: string) => removeFavorite(articleId),
    onSuccess: (_, articleId) => {
      removeFromStore(articleId);
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.FAVORITES] });
    },
  });
}

// Hook for toggling favorite status
export function useToggleFavorite() {
  const isFavorite = useFavoritesStore((state) => state.isFavorite);
  const addMutation = useAddFavorite();
  const removeMutation = useRemoveFavorite();

  const toggle = (article: ArticleListItem) => {
    if (isFavorite(article.id)) {
      removeMutation.mutate(article.id);
    } else {
      addMutation.mutate({ articleId: article.id, article });
    }
  };

  return {
    toggle,
    isLoading: addMutation.isPending || removeMutation.isPending,
  };
}
