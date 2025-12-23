import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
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
import { mockCategories } from "@/src/data/mockData";
import type { Category } from "@/src/types";

export default function CategoriesScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const handleCategoryPress = (category: Category) => {
    router.push(`/category/${category.id}`);
  };

  const renderCategoryItem = ({ item }: { item: Category }) => (
    <Pressable
      style={[
        styles.categoryCard,
        { backgroundColor: colorScheme === "dark" ? "#2D2D2D" : "#fff" },
      ]}
      onPress={() => handleCategoryPress(item)}
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: item.color || "#3B82F6" },
        ]}
      >
        <Ionicons
          name={(item.icon as any) || "newspaper-outline"}
          size={28}
          color="#fff"
        />
      </View>
      <View style={styles.categoryInfo}>
        <Text style={[styles.categoryName, { color: colors.text }]}>
          {item.name}
        </Text>
        {item.description && (
          <Text
            style={[styles.categoryDescription, { color: colors.icon }]}
            numberOfLines={2}
          >
            {item.description}
          </Text>
        )}
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.icon} />
    </Pressable>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Categories
        </Text>
        <Text style={[styles.headerSubtitle, { color: colors.icon }]}>
          Browse news by topic
        </Text>
      </View>

      <FlatList
        data={mockCategories}
        keyExtractor={(item) => item.id}
        renderItem={renderCategoryItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  categoryCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 13,
    lineHeight: 18,
  },
});
