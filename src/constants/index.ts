export * from "./api";

// App constants
export const APP_NAME = "News Reader";

// Storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: "auth_token",
  REFRESH_TOKEN: "refresh_token",
  USER: "user",
  THEME: "theme",
  FAVORITES: "favorites",
};

// Date formats
export const DATE_FORMATS = {
  DISPLAY: "MMM dd, yyyy",
  DISPLAY_WITH_TIME: "MMM dd, yyyy HH:mm",
  API: "yyyy-MM-dd",
};

// Colors for categories
export const CATEGORY_COLORS: Record<string, string> = {
  technology: "#3B82F6",
  business: "#10B981",
  sports: "#F59E0B",
  entertainment: "#EC4899",
  health: "#EF4444",
  science: "#8B5CF6",
  politics: "#6366F1",
  world: "#14B8A6",
  default: "#6B7280",
};
