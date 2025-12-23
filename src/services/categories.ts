import { API_ENDPOINTS } from "../constants/api";
import type { Category } from "../types";
import api from "./api";

// Get all categories
export async function getCategories(): Promise<Category[]> {
  const response = await api.get<{ data: Category[] }>(
    API_ENDPOINTS.CATEGORIES
  );
  return response.data.data;
}

// Get category by ID
export async function getCategoryById(id: string): Promise<Category> {
  const response = await api.get<{ data: Category }>(
    API_ENDPOINTS.CATEGORY_BY_ID(id)
  );
  return response.data.data;
}
