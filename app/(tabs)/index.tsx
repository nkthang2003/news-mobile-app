import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Colors } from "@/constants/theme";
import { ArticleCard } from "@/src/components/ArticleCard";
import { CategoryChip } from "@/src/components/CategoryChip";
import {
  getMockFeaturedArticles,
  mockArticles,
  mockCategories,
} from "@/src/data/mockData";
import { useFavoritesStore } from "@/src/stores/favoritesStore";
import type { ArticleListItem } from "@/src/types";

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { addFavorite, removeFavorite, isFavorite } = useFavoritesStore();

  const featuredArticles = getMockFeaturedArticles();
  const articles = selectedCategory
    ? mockArticles.filter((a) => a.category.id === selectedCategory)
    : mockArticles;

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const handleFavoritePress = (article: ArticleListItem) => {
    if (isFavorite(article.id)) {
      removeFavorite(article.id);
    } else {
      addFavorite(article);
    }
  };

  const renderHeader = () => (
    <View>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: colors.icon }]}>
            Good morning
          </Text>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            News Today
          </Text>
        </View>
        <Pressable
          style={[
            styles.searchButton,
            { backgroundColor: colorScheme === "dark" ? "#2D2D2D" : "#F3F4F6" },
          ]}
          onPress={() => router.push("/search")}
        >
          <Ionicons name="search" size={22} color={colors.icon} />
        </Pressable>
      </View>

      {/* Featured Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Featured
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredScroll}
        >
          {featuredArticles.map((article) => (
            <View key={article.id} style={styles.featuredItem}>
              <ArticleCard
                article={article}
                variant="featured"
                onFavoritePress={() => handleFavoritePress(article)}
              />
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Categories
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          <CategoryChip
            category={{ id: "all", name: "All", slug: "all" }}
            isSelected={selectedCategory === null}
            onPress={() => setSelectedCategory(null)}
          />
          {mockCategories.map((category) => (
            <CategoryChip
              key={category.id}
              category={category}
              isSelected={selectedCategory === category.id}
              onPress={() => setSelectedCategory(category.id)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Latest News Header */}
      <View style={styles.latestHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Latest News
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <FlatList
        data={articles}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ArticleCard
            article={item}
            onFavoritePress={() => handleFavoritePress(item)}
          />
        )}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  greeting: {
    fontSize: 14,
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
  },
  searchButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  featuredScroll: {
    paddingLeft: 0,
  },
  featuredItem: {
    width: 320,
  },
  categoriesScroll: {
    paddingHorizontal: 16,
  },
  latestHeader: {
    marginBottom: 8,
  },
});
