import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "../constants/api";
import type { GetArticlesParams } from "../services/articles";
import {
  getArticleById,
  getArticles,
  getArticlesByCategory,
  getFeaturedArticles,
  searchArticles,
} from "../services/articles";

// Hook for fetching paginated articles
export function useArticles(params: GetArticlesParams = {}) {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.ARTICLES, params],
    queryFn: ({ pageParam = 1 }) => getArticles({ ...params, page: pageParam }),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.meta;
      return page < totalPages ? page + 1 : undefined;
    },
    initialPageParam: 1,
  });
}

// Hook for fetching featured articles
export function useFeaturedArticles() {
  return useQuery({
    queryKey: [QUERY_KEYS.FEATURED_ARTICLES],
    queryFn: getFeaturedArticles,
  });
}

// Hook for fetching a single article
export function useArticle(id: string) {
  return useQuery({
    queryKey: [QUERY_KEYS.ARTICLE, id],
    queryFn: () => getArticleById(id),
    enabled: !!id,
  });
}

// Hook for searching articles
export function useSearchArticles(query: string) {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.SEARCH, query],
    queryFn: ({ pageParam = 1 }) => searchArticles(query, pageParam),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.meta;
      return page < totalPages ? page + 1 : undefined;
    },
    initialPageParam: 1,
    enabled: query.length > 0,
  });
}

// Hook for fetching articles by category
export function useCategoryArticles(categoryId: string) {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.CATEGORY_ARTICLES, categoryId],
    queryFn: ({ pageParam = 1 }) =>
      getArticlesByCategory(categoryId, pageParam),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.meta;
      return page < totalPages ? page + 1 : undefined;
    },
    initialPageParam: 1,
    enabled: !!categoryId,
  });
}
