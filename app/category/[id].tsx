import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Colors } from "@/constants/theme";
import { ArticleCard } from "@/src/components/ArticleCard";
import { EmptyState } from "@/src/components/EmptyState";
import { getMockArticlesByCategory, mockCategories } from "@/src/data/mockData";
import { useFavoritesStore } from "@/src/stores/favoritesStore";
import type { ArticleListItem } from "@/src/types";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const { addFavorite, removeFavorite, isFavorite } = useFavoritesStore();

  const category = mockCategories.find((c) => c.id === id);
  const articles = getMockArticlesByCategory(id || "");

  const handleFavoritePress = (article: ArticleListItem) => {
    if (isFavorite(article.id)) {
      removeFavorite(article.id);
    } else {
      addFavorite(article);
    }
  };

  if (!category) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <EmptyState
          icon="folder-outline"
          title="Category not found"
          message="The category you're looking for doesn't exist."
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <View style={styles.headerContent}>
          <View
            style={[
              styles.categoryIcon,
              { backgroundColor: category.color || "#3B82F6" },
            ]}
          >
            <Ionicons
              name={(category.icon as any) || "newspaper-outline"}
              size={20}
              color="#fff"
            />
          </View>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              {category.name}
            </Text>
            <Text style={[styles.articleCount, { color: colors.icon }]}>
              {articles.length} {articles.length === 1 ? "article" : "articles"}
            </Text>
          </View>
        </View>
      </View>

      {articles.length === 0 ? (
        <EmptyState
          icon="newspaper-outline"
          title="No articles yet"
          message={`There are no articles in ${category.name} category yet.`}
        />
      ) : (
        <FlatList
          data={articles}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ArticleCard
              article={item}
              onFavoritePress={() => handleFavoritePress(item)}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  articleCount: {
    fontSize: 13,
    marginTop: 2,
  },
  listContent: {
    paddingBottom: 20,
  },
});
