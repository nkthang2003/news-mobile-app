import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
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
import { SearchBar } from "@/src/components/SearchBar";
import { mockCategories, searchMockArticles } from "@/src/data/mockData";
import { useFavoritesStore } from "@/src/stores/favoritesStore";
import type { ArticleListItem, Category } from "@/src/types";

export default function SearchScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches] = useState([
    "Technology",
    "Sports",
    "Business",
    "Health",
  ]);

  const { addFavorite, removeFavorite, isFavorite } = useFavoritesStore();

  const searchResults =
    searchQuery.length > 0 ? searchMockArticles(searchQuery) : [];

  const handleFavoritePress = (article: ArticleListItem) => {
    if (isFavorite(article.id)) {
      removeFavorite(article.id);
    } else {
      addFavorite(article);
    }
  };

  const handleCategoryPress = (category: Category) => {
    router.push(`/category/${category.id}`);
  };

  const handleRecentSearchPress = (query: string) => {
    setSearchQuery(query);
  };

  const renderEmptyState = () => {
    if (searchQuery.length > 0) {
      return (
        <EmptyState
          icon="search-outline"
          title="No results found"
          message={`We couldn't find any articles matching "${searchQuery}"`}
        />
      );
    }

    return (
      <View style={styles.emptyContainer}>
        {/* Recent Searches */}
        {recentSearches.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Recent Searches
            </Text>
            <View style={styles.recentList}>
              {recentSearches.map((query, index) => (
                <Pressable
                  key={index}
                  style={[
                    styles.recentItem,
                    {
                      backgroundColor:
                        colorScheme === "dark" ? "#2D2D2D" : "#F3F4F6",
                    },
                  ]}
                  onPress={() => handleRecentSearchPress(query)}
                >
                  <Ionicons name="time-outline" size={16} color={colors.icon} />
                  <Text style={[styles.recentText, { color: colors.text }]}>
                    {query}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        {/* Trending Topics */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Trending Topics
          </Text>
          <View style={styles.topicsGrid}>
            {mockCategories.slice(0, 6).map((category) => (
              <Pressable
                key={category.id}
                style={[
                  styles.topicItem,
                  { backgroundColor: category.color || "#3B82F6" },
                ]}
                onPress={() => handleCategoryPress(category)}
              >
                <Ionicons
                  name={(category.icon as any) || "newspaper-outline"}
                  size={24}
                  color="#fff"
                />
                <Text style={styles.topicText}>{category.name}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.closeButton} onPress={() => router.back()}>
          <Ionicons name="close" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Search</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Search Bar */}
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search articles, topics..."
        onClear={() => setSearchQuery("")}
        autoFocus
      />

      {/* Results or Empty State */}
      {searchResults.length > 0 ? (
        <FlatList
          data={searchResults}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ArticleCard
              article={item}
              variant="compact"
              onFavoritePress={() => handleFavoritePress(item)}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <Text style={[styles.resultsCount, { color: colors.icon }]}>
              {searchResults.length}{" "}
              {searchResults.length === 1 ? "result" : "results"} found
            </Text>
          }
        />
      ) : (
        renderEmptyState()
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
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  placeholder: {
    width: 40,
  },
  listContent: {
    paddingBottom: 20,
  },
  resultsCount: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
  },
  emptyContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },
  recentList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  recentItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 8,
  },
  recentText: {
    fontSize: 14,
  },
  topicsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  topicItem: {
    width: "47%",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    gap: 8,
  },
  topicText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
