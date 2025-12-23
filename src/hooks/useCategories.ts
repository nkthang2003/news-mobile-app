import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "../constants/api";
import { getCategories, getCategoryById } from "../services/categories";

// Hook for fetching all categories
export function useCategories() {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES],
    queryFn: getCategories,
  });
}

// Hook for fetching a single category
export function useCategory(id: string) {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES, id],
    queryFn: () => getCategoryById(id),
    enabled: !!id,
  });
}
