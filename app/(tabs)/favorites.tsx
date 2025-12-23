import React from "react";
import { FlatList, StyleSheet, Text, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Colors } from "@/constants/theme";
import { ArticleCard } from "@/src/components/ArticleCard";
import { EmptyState } from "@/src/components/EmptyState";
import { useFavoritesStore } from "@/src/stores/favoritesStore";
import type { ArticleListItem } from "@/src/types";

export default function FavoritesScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const { favorites, removeFavorite } = useFavoritesStore();

  const handleFavoritePress = (article: ArticleListItem) => {
    removeFavorite(article.id);
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Favorites
        </Text>
        <Text style={[styles.headerSubtitle, { color: colors.icon }]}>
          {favorites.length} saved{" "}
          {favorites.length === 1 ? "article" : "articles"}
        </Text>
      </View>

      {favorites.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="No favorites yet"
          message="Articles you save will appear here. Tap the heart icon on any article to save it."
        />
      ) : (
        <FlatList
          data={favorites}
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
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
  },
  listContent: {
    paddingBottom: 20,
  },
});
