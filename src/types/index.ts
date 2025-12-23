// User type
export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

// Author type
export interface Author {
  id: string;
  name: string;
  avatar?: string;
  bio?: string;
}

// Category type
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  color?: string;
}

// Article type
export interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  thumbnail: string;
  author: Author;
  category: Category;
  publishedAt: string;
  readTime: number;
  viewCount: number;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

// Article list item (lighter version for lists)
export interface ArticleListItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  thumbnail: string;
  author: Author;
  category: Category;
  publishedAt: string;
  readTime: number;
  isFeatured: boolean;
}

// Favorite Article type
export interface FavoriteArticle {
  id: string;
  userId: string;
  articleId: string;
  article: ArticleListItem;
  createdAt: string;
}

// Comment type
export interface Comment {
  id: string;
  content: string;
  userId: string;
  user: User;
  articleId: string;
  parentId?: string;
  replies?: Comment[];
  createdAt: string;
  updatedAt: string;
}

// API Response types
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}
