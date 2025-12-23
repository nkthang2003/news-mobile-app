import { API_ENDPOINTS } from "../constants/api";
import type { Comment, PaginatedResponse } from "../types";
import api from "./api";

// Get comments for an article
export async function getComments(
  articleId: string,
  page = 1,
  limit = 20
): Promise<PaginatedResponse<Comment>> {
  const response = await api.get<PaginatedResponse<Comment>>(
    API_ENDPOINTS.COMMENTS_BY_ARTICLE(articleId),
    { params: { page, limit } }
  );
  return response.data;
}

// Add a comment to an article
export async function addComment(
  articleId: string,
  content: string,
  parentId?: string
): Promise<Comment> {
  const response = await api.post<{ data: Comment }>(
    API_ENDPOINTS.ADD_COMMENT(articleId),
    {
      content,
      parentId,
    }
  );
  return response.data.data;
}

// Delete a comment
export async function deleteComment(commentId: string): Promise<void> {
  await api.delete(API_ENDPOINTS.DELETE_COMMENT(commentId));
}
