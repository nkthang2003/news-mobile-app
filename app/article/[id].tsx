import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  useWindowDimensions,
  View,
} from "react-native";
import RenderHtml from "react-native-render-html";
import { SafeAreaView } from "react-native-safe-area-context";

import { Colors } from "@/constants/theme";
import { ErrorView } from "@/src/components/ErrorView";
import { getMockArticleById, mockComments } from "@/src/data/mockData";
import { useFavoritesStore } from "@/src/stores/favoritesStore";
import type { Comment } from "@/src/types";
import { formatFullDate, formatReadTime } from "@/src/utils/format";

export default function ArticleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const { width } = useWindowDimensions();

  const [commentText, setCommentText] = useState("");
  const [showComments, setShowComments] = useState(false);

  const { addFavorite, removeFavorite, isFavorite } = useFavoritesStore();

  const article = getMockArticleById(id || "");

  if (!article) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <ErrorView message="Article not found" onRetry={() => router.back()} />
      </SafeAreaView>
    );
  }

  const isArticleFavorite = isFavorite(article.id);

  const handleFavoritePress = () => {
    if (isArticleFavorite) {
      removeFavorite(article.id);
    } else {
      addFavorite({
        id: article.id,
        title: article.title,
        slug: article.slug,
        summary: article.summary,
        thumbnail: article.thumbnail,
        author: article.author,
        category: article.category,
        publishedAt: article.publishedAt,
        readTime: article.readTime,
        isFeatured: article.isFeatured,
      });
    }
  };

  const handleShare = () => {
    // Share functionality would go here
    console.log("Share article");
  };

  const handleSubmitComment = () => {
    if (commentText.trim()) {
      console.log("Submit comment:", commentText);
      setCommentText("");
    }
  };

  const tagsStyles = {
    body: {
      color: colors.text,
      fontSize: 17,
      lineHeight: 28,
    },
    h2: {
      color: colors.text,
      fontSize: 22,
      fontWeight: "700" as const,
      marginTop: 24,
      marginBottom: 12,
    },
    p: {
      marginBottom: 16,
    },
    ul: {
      marginBottom: 16,
    },
    li: {
      marginBottom: 8,
    },
    blockquote: {
      borderLeftWidth: 4,
      borderLeftColor: colors.tint,
      paddingLeft: 16,
      marginVertical: 16,
      fontStyle: "italic" as const,
    },
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <View style={styles.headerActions}>
          <Pressable style={styles.headerButton} onPress={handleFavoritePress}>
            <Ionicons
              name={isArticleFavorite ? "heart" : "heart-outline"}
              size={24}
              color={isArticleFavorite ? "#EF4444" : colors.text}
            />
          </Pressable>
          <Pressable style={styles.headerButton} onPress={handleShare}>
            <Ionicons name="share-outline" size={24} color={colors.text} />
          </Pressable>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <Image
          source={{ uri: article.thumbnail }}
          style={styles.heroImage}
          contentFit="cover"
          transition={200}
        />

        <View style={styles.content}>
          {/* Category */}
          <View
            style={[
              styles.categoryBadge,
              { backgroundColor: article.category.color || "#3B82F6" },
            ]}
          >
            <Text style={styles.categoryText}>{article.category.name}</Text>
          </View>

          {/* Title */}
          <Text style={[styles.title, { color: colors.text }]}>
            {article.title}
          </Text>

          {/* Author & Meta */}
          <View style={styles.metaContainer}>
            <View style={styles.authorContainer}>
              {article.author.avatar && (
                <Image
                  source={{ uri: article.author.avatar }}
                  style={styles.authorAvatar}
                  contentFit="cover"
                />
              )}
              <View>
                <Text style={[styles.authorName, { color: colors.text }]}>
                  {article.author.name}
                </Text>
                <Text style={[styles.publishDate, { color: colors.icon }]}>
                  {formatFullDate(article.publishedAt)}
                </Text>
              </View>
            </View>
            <View style={styles.readTimeContainer}>
              <Ionicons name="time-outline" size={16} color={colors.icon} />
              <Text style={[styles.readTime, { color: colors.icon }]}>
                {formatReadTime(article.readTime)}
              </Text>
            </View>
          </View>

          {/* Article Content */}
          <View style={styles.articleContent}>
            <RenderHtml
              contentWidth={width - 32}
              source={{ html: article.content }}
              tagsStyles={tagsStyles}
            />
          </View>

          {/* Stats */}
          <View
            style={[
              styles.statsContainer,
              {
                borderTopColor: colorScheme === "dark" ? "#2D2D2D" : "#E5E7EB",
              },
            ]}
          >
            <View style={styles.statItem}>
              <Ionicons name="eye-outline" size={20} color={colors.icon} />
              <Text style={[styles.statText, { color: colors.icon }]}>
                {article.viewCount.toLocaleString()} views
              </Text>
            </View>
            <Pressable
              style={styles.statItem}
              onPress={() => setShowComments(!showComments)}
            >
              <Ionicons
                name="chatbubble-outline"
                size={20}
                color={colors.icon}
              />
              <Text style={[styles.statText, { color: colors.icon }]}>
                {mockComments.length} comments
              </Text>
            </Pressable>
          </View>

          {/* Comments Section */}
          {showComments && (
            <View style={styles.commentsSection}>
              <Text style={[styles.commentsTitle, { color: colors.text }]}>
                Comments
              </Text>

              {/* Comment Input */}
              <View
                style={[
                  styles.commentInputContainer,
                  {
                    backgroundColor:
                      colorScheme === "dark" ? "#2D2D2D" : "#F3F4F6",
                  },
                ]}
              >
                <TextInput
                  style={[styles.commentInput, { color: colors.text }]}
                  placeholder="Write a comment..."
                  placeholderTextColor={colors.icon}
                  value={commentText}
                  onChangeText={setCommentText}
                  multiline
                />
                <Pressable
                  style={[styles.sendButton, { backgroundColor: colors.tint }]}
                  onPress={handleSubmitComment}
                >
                  <Ionicons name="send" size={18} color="#fff" />
                </Pressable>
              </View>

              {/* Comments List */}
              {mockComments.map((comment) => (
                <CommentItem
                  key={comment.id}
                  comment={comment}
                  colors={colors}
                  colorScheme={colorScheme}
                />
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

interface CommentItemProps {
  comment: Comment;
  colors: typeof Colors.light;
  colorScheme: "light" | "dark";
}

function CommentItem({ comment, colors, colorScheme }: CommentItemProps) {
  return (
    <View
      style={[
        styles.commentItem,
        { backgroundColor: colorScheme === "dark" ? "#2D2D2D" : "#fff" },
      ]}
    >
      <Image
        source={{ uri: comment.user.avatar }}
        style={styles.commentAvatar}
        contentFit="cover"
      />
      <View style={styles.commentContent}>
        <View style={styles.commentHeader}>
          <Text style={[styles.commentAuthor, { color: colors.text }]}>
            {comment.user.username}
          </Text>
          <Text style={[styles.commentTime, { color: colors.icon }]}>
            {new Date(comment.createdAt).toLocaleDateString()}
          </Text>
        </View>
        <Text style={[styles.commentText, { color: colors.text }]}>
          {comment.content}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  heroImage: {
    width: "100%",
    height: 250,
  },
  content: {
    padding: 16,
  },
  categoryBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  categoryText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    lineHeight: 34,
    marginBottom: 16,
  },
  metaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  authorContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  authorAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  authorName: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 2,
  },
  publishDate: {
    fontSize: 13,
  },
  readTimeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  readTime: {
    fontSize: 13,
  },
  articleContent: {
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 16,
    borderTopWidth: 1,
    marginBottom: 16,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statText: {
    fontSize: 14,
  },
  commentsSection: {
    marginTop: 8,
  },
  commentsTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },
  commentInputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    padding: 12,
    borderRadius: 16,
    marginBottom: 16,
  },
  commentInput: {
    flex: 1,
    fontSize: 15,
    maxHeight: 100,
    paddingRight: 12,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  commentItem: {
    flexDirection: "row",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  commentAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  commentContent: {
    flex: 1,
  },
  commentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  commentAuthor: {
    fontSize: 14,
    fontWeight: "600",
  },
  commentTime: {
    fontSize: 12,
  },
  commentText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
