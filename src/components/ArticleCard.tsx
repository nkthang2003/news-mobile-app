import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { Colors } from "../../constants/theme";
import { useFavoritesStore } from "../stores/favoritesStore";
import type { ArticleListItem } from "../types";
import { formatDate, formatReadTime } from "../utils/format";

interface ArticleCardProps {
  article: ArticleListItem;
  variant?: "default" | "compact" | "featured";
  onFavoritePress?: () => void;
}

export function ArticleCard({
  article,
  variant = "default",
  onFavoritePress,
}: ArticleCardProps) {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const isFavorite = useFavoritesStore((state) => state.isFavorite(article.id));

  const handlePress = () => {
    router.push(`/article/${article.id}`);
  };

  if (variant === "featured") {
    return (
      <Pressable
        style={[styles.featuredCard, { backgroundColor: colors.background }]}
        onPress={handlePress}
      >
        <Image
          source={{ uri: article.thumbnail }}
          style={styles.featuredImage}
          contentFit="cover"
          transition={200}
        />
        <View style={styles.featuredOverlay}>
          <View
            style={[
              styles.categoryBadge,
              { backgroundColor: article.category.color || "#3B82F6" },
            ]}
          >
            <Text style={styles.categoryBadgeText}>
              {article.category.name}
            </Text>
          </View>
          <Text style={styles.featuredTitle} numberOfLines={2}>
            {article.title}
          </Text>
          <View style={styles.featuredMeta}>
            <Text style={styles.featuredMetaText}>{article.author.name}</Text>
            <Text style={styles.featuredMetaText}>•</Text>
            <Text style={styles.featuredMetaText}>
              {formatDate(article.publishedAt)}
            </Text>
          </View>
        </View>
        <Pressable
          style={styles.favoriteButton}
          onPress={onFavoritePress}
          hitSlop={10}
        >
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={24}
            color={isFavorite ? "#EF4444" : "#fff"}
          />
        </Pressable>
      </Pressable>
    );
  }

  if (variant === "compact") {
    return (
      <Pressable
        style={[styles.compactCard, { backgroundColor: colors.background }]}
        onPress={handlePress}
      >
        <Image
          source={{ uri: article.thumbnail }}
          style={styles.compactImage}
          contentFit="cover"
          transition={200}
        />
        <View style={styles.compactContent}>
          <Text
            style={[
              styles.compactCategory,
              { color: article.category.color || "#3B82F6" },
            ]}
          >
            {article.category.name}
          </Text>
          <Text
            style={[styles.compactTitle, { color: colors.text }]}
            numberOfLines={2}
          >
            {article.title}
          </Text>
          <Text style={[styles.compactMeta, { color: colors.icon }]}>
            {formatDate(article.publishedAt)} •{" "}
            {formatReadTime(article.readTime)}
          </Text>
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable
      style={[styles.card, { backgroundColor: colors.background }]}
      onPress={handlePress}
    >
      <Image
        source={{ uri: article.thumbnail }}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text
            style={[
              styles.category,
              { color: article.category.color || "#3B82F6" },
            ]}
          >
            {article.category.name}
          </Text>
          <Pressable onPress={onFavoritePress} hitSlop={10}>
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={20}
              color={isFavorite ? "#EF4444" : colors.icon}
            />
          </Pressable>
        </View>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {article.title}
        </Text>
        <Text
          style={[styles.summary, { color: colors.icon }]}
          numberOfLines={2}
        >
          {article.summary}
        </Text>
        <View style={styles.footer}>
          <View style={styles.authorInfo}>
            {article.author.avatar && (
              <Image
                source={{ uri: article.author.avatar }}
                style={styles.authorAvatar}
                contentFit="cover"
              />
            )}
            <Text style={[styles.authorName, { color: colors.text }]}>
              {article.author.name}
            </Text>
          </View>
          <Text style={[styles.meta, { color: colors.icon }]}>
            {formatDate(article.publishedAt)} •{" "}
            {formatReadTime(article.readTime)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // Default card styles
  card: {
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 180,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  category: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
    lineHeight: 24,
  },
  summary: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  authorInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  authorAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
  },
  authorName: {
    fontSize: 13,
    fontWeight: "500",
  },
  meta: {
    fontSize: 12,
  },

  // Featured card styles
  featuredCard: {
    height: 280,
    borderRadius: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    overflow: "hidden",
  },
  featuredImage: {
    width: "100%",
    height: "100%",
  },
  featuredOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingTop: 60,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  categoryBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 8,
  },
  categoryBadgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  featuredTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
    lineHeight: 28,
  },
  featuredMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  featuredMetaText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
  },
  favoriteButton: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },

  // Compact card styles
  compactCard: {
    flexDirection: "row",
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  compactImage: {
    width: 100,
    height: 80,
    borderRadius: 8,
  },
  compactContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },
  compactCategory: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  compactTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 4,
    lineHeight: 20,
  },
  compactMeta: {
    fontSize: 12,
  },
});
