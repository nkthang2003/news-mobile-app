import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, useColorScheme } from "react-native";
import { Colors } from "../../constants/theme";
import { CATEGORY_COLORS } from "../constants";
import type { Category } from "../types";

interface CategoryChipProps {
  category: Category;
  isSelected?: boolean;
  onPress?: () => void;
  showIcon?: boolean;
}

export function CategoryChip({
  category,
  isSelected = false,
  onPress,
  showIcon = false,
}: CategoryChipProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const categoryColor =
    category.color || CATEGORY_COLORS[category.slug] || CATEGORY_COLORS.default;

  return (
    <Pressable
      style={[
        styles.chip,
        isSelected
          ? { backgroundColor: categoryColor }
          : { backgroundColor: colorScheme === "dark" ? "#2D2D2D" : "#F3F4F6" },
      ]}
      onPress={onPress}
    >
      {showIcon && category.icon && (
        <Ionicons
          name={category.icon as any}
          size={14}
          color={isSelected ? "#fff" : categoryColor}
          style={styles.icon}
        />
      )}
      <Text
        style={[
          styles.text,
          isSelected ? { color: "#fff" } : { color: colors.text },
        ]}
      >
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  icon: {
    marginRight: 6,
  },
  text: {
    fontSize: 14,
    fontWeight: "500",
  },
});
