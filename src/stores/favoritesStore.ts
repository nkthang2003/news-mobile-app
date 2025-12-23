import { create } from "zustand";
import type { ArticleListItem } from "../types";

interface FavoritesState {
  favorites: ArticleListItem[];
  favoriteIds: Set<string>;

  // Actions
  setFavorites: (articles: ArticleListItem[]) => void;
  addFavorite: (article: ArticleListItem) => void;
  removeFavorite: (articleId: string) => void;
  isFavorite: (articleId: string) => boolean;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: [],
  favoriteIds: new Set(),

  setFavorites: (articles) => {
    const ids = new Set(articles.map((a) => a.id));
    set({ favorites: articles, favoriteIds: ids });
  },

  addFavorite: (article) => {
    const { favorites, favoriteIds } = get();
    if (!favoriteIds.has(article.id)) {
      const newIds = new Set(favoriteIds);
      newIds.add(article.id);
      set({
        favorites: [article, ...favorites],
        favoriteIds: newIds,
      });
    }
  },

  removeFavorite: (articleId) => {
    const { favorites, favoriteIds } = get();
    const newIds = new Set(favoriteIds);
    newIds.delete(articleId);
    set({
      favorites: favorites.filter((a) => a.id !== articleId),
      favoriteIds: newIds,
    });
  },

  isFavorite: (articleId) => {
    return get().favoriteIds.has(articleId);
  },

  clearFavorites: () => {
    set({ favorites: [], favoriteIds: new Set() });
  },
}));
