// API Configuration
// Change this to your actual backend URL
export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000/api";

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  LOGOUT: "/auth/logout",
  REFRESH_TOKEN: "/auth/refresh",

  // Articles
  ARTICLES: "/articles",
  ARTICLE_BY_ID: (id: string) => `/articles/${id}`,
  ARTICLE_BY_SLUG: (slug: string) => `/articles/slug/${slug}`,
  FEATURED_ARTICLES: "/articles/featured",
  SEARCH_ARTICLES: "/articles/search",

  // Categories
  CATEGORIES: "/categories",
  CATEGORY_BY_ID: (id: string) => `/categories/${id}`,
  ARTICLES_BY_CATEGORY: (categoryId: string) =>
    `/categories/${categoryId}/articles`,

  // Favorites
  FAVORITES: "/favorites",
  ADD_FAVORITE: "/favorites",
  REMOVE_FAVORITE: (articleId: string) => `/favorites/${articleId}`,
  CHECK_FAVORITE: (articleId: string) => `/favorites/check/${articleId}`,

  // Comments
  COMMENTS_BY_ARTICLE: (articleId: string) => `/articles/${articleId}/comments`,
  ADD_COMMENT: (articleId: string) => `/articles/${articleId}/comments`,
  DELETE_COMMENT: (commentId: string) => `/comments/${commentId}`,

  // User
  USER_PROFILE: "/users/me",
  UPDATE_PROFILE: "/users/me",
};

// Query Keys for TanStack Query
export const QUERY_KEYS = {
  ARTICLES: "articles",
  ARTICLE: "article",
  FEATURED_ARTICLES: "featuredArticles",
  CATEGORIES: "categories",
  CATEGORY_ARTICLES: "categoryArticles",
  FAVORITES: "favorites",
  COMMENTS: "comments",
  USER: "user",
  SEARCH: "search",
};

// Pagination defaults
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
};
