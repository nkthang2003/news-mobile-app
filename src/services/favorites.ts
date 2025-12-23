import { API_ENDPOINTS } from "../constants/api";
import type { FavoriteArticle, PaginatedResponse } from "../types";
import api from "./api";

// Get user's favorite articles
export async function getFavorites(
  page = 1,
  limit = 10
): Promise<PaginatedResponse<FavoriteArticle>> {
  const response = await api.get<PaginatedResponse<FavoriteArticle>>(
    API_ENDPOINTS.FAVORITES,
    {
      params: { page, limit },
    }
  );
  return response.data;
}

// Add article to favorites
export async function addFavorite(articleId: string): Promise<FavoriteArticle> {
  const response = await api.post<{ data: FavoriteArticle }>(
    API_ENDPOINTS.ADD_FAVORITE,
    {
      articleId,
    }
  );
  return response.data.data;
}

// Remove article from favorites
export async function removeFavorite(articleId: string): Promise<void> {
  await api.delete(API_ENDPOINTS.REMOVE_FAVORITE(articleId));
}

// Check if article is favorited
export async function checkFavorite(articleId: string): Promise<boolean> {
  const response = await api.get<{ data: { isFavorite: boolean } }>(
    API_ENDPOINTS.CHECK_FAVORITE(articleId)
  );
  return response.data.data.isFavorite;
}
