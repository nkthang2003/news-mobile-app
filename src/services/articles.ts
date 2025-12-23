import { API_ENDPOINTS, PAGINATION } from "../constants/api";
import type { Article, ArticleListItem, PaginatedResponse } from "../types";
import api from "./api";

export interface GetArticlesParams {
  page?: number;
  limit?: number;
  categoryId?: string;
  search?: string;
}

// Get all articles with pagination
export async function getArticles(
  params: GetArticlesParams = {}
): Promise<PaginatedResponse<ArticleListItem>> {
  const {
    page = PAGINATION.DEFAULT_PAGE,
    limit = PAGINATION.DEFAULT_LIMIT,
    categoryId,
    search,
  } = params;

  const response = await api.get<PaginatedResponse<ArticleListItem>>(
    API_ENDPOINTS.ARTICLES,
    {
      params: { page, limit, categoryId, search },
    }
  );

  return response.data;
}

// Get featured articles
export async function getFeaturedArticles(): Promise<ArticleListItem[]> {
  const response = await api.get<{ data: ArticleListItem[] }>(
    API_ENDPOINTS.FEATURED_ARTICLES
  );
  return response.data.data;
}

// Get article by ID
export async function getArticleById(id: string): Promise<Article> {
  const response = await api.get<{ data: Article }>(
    API_ENDPOINTS.ARTICLE_BY_ID(id)
  );
  return response.data.data;
}

// Get article by slug
export async function getArticleBySlug(slug: string): Promise<Article> {
  const response = await api.get<{ data: Article }>(
    API_ENDPOINTS.ARTICLE_BY_SLUG(slug)
  );
  return response.data.data;
}

// Search articles
export async function searchArticles(
  query: string,
  page = 1,
  limit = 10
): Promise<PaginatedResponse<ArticleListItem>> {
  const response = await api.get<PaginatedResponse<ArticleListItem>>(
    API_ENDPOINTS.SEARCH_ARTICLES,
    {
      params: { q: query, page, limit },
    }
  );
  return response.data;
}

// Get articles by category
export async function getArticlesByCategory(
  categoryId: string,
  page = 1,
  limit = 10
): Promise<PaginatedResponse<ArticleListItem>> {
  const response = await api.get<PaginatedResponse<ArticleListItem>>(
    API_ENDPOINTS.ARTICLES_BY_CATEGORY(categoryId),
    { params: { page, limit } }
  );
  return response.data;
}
