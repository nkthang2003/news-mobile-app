import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Colors } from "@/constants/theme";
import { mockUser } from "@/src/data/mockData";
import { useFavoritesStore } from "@/src/stores/favoritesStore";

interface MenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  showArrow?: boolean;
  iconColor?: string;
}

function MenuItem({
  icon,
  title,
  subtitle,
  onPress,
  showArrow = true,
  iconColor,
}: MenuItemProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  return (
    <Pressable
      style={[
        styles.menuItem,
        { backgroundColor: colorScheme === "dark" ? "#2D2D2D" : "#fff" },
      ]}
      onPress={onPress}
    >
      <View
        style={[
          styles.menuIconContainer,
          { backgroundColor: iconColor || colors.tint },
        ]}
      >
        <Ionicons name={icon} size={20} color="#fff" />
      </View>
      <View style={styles.menuContent}>
        <Text style={[styles.menuTitle, { color: colors.text }]}>{title}</Text>
        {subtitle && (
          <Text style={[styles.menuSubtitle, { color: colors.icon }]}>
            {subtitle}
          </Text>
        )}
      </View>
      {showArrow && (
        <Ionicons name="chevron-forward" size={20} color={colors.icon} />
      )}
    </Pressable>
  );
}

export default function ProfileScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const favoritesCount = useFavoritesStore((state) => state.favorites.length);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Profile
          </Text>
        </View>

        {/* User Info */}
        <View
          style={[
            styles.userCard,
            { backgroundColor: colorScheme === "dark" ? "#2D2D2D" : "#fff" },
          ]}
        >
          <Image
            source={{ uri: mockUser.avatar }}
            style={styles.avatar}
            contentFit="cover"
          />
          <View style={styles.userInfo}>
            <Text style={[styles.userName, { color: colors.text }]}>
              {mockUser.username}
            </Text>
            <Text style={[styles.userEmail, { color: colors.icon }]}>
              {mockUser.email}
            </Text>
          </View>
          <Pressable style={[styles.editButton, { borderColor: colors.tint }]}>
            <Text style={[styles.editButtonText, { color: colors.tint }]}>
              Edit
            </Text>
          </Pressable>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colorScheme === "dark" ? "#2D2D2D" : "#fff" },
            ]}
          >
            <Ionicons name="heart" size={24} color="#EF4444" />
            <Text style={[styles.statNumber, { color: colors.text }]}>
              {favoritesCount}
            </Text>
            <Text style={[styles.statLabel, { color: colors.icon }]}>
              Favorites
            </Text>
          </View>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colorScheme === "dark" ? "#2D2D2D" : "#fff" },
            ]}
          >
            <Ionicons name="time" size={24} color="#3B82F6" />
            <Text style={[styles.statNumber, { color: colors.text }]}>12</Text>
            <Text style={[styles.statLabel, { color: colors.icon }]}>
              Read Today
            </Text>
          </View>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colorScheme === "dark" ? "#2D2D2D" : "#fff" },
            ]}
          >
            <Ionicons name="chatbubble" size={24} color="#10B981" />
            <Text style={[styles.statNumber, { color: colors.text }]}>5</Text>
            <Text style={[styles.statLabel, { color: colors.icon }]}>
              Comments
            </Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Settings
          </Text>
          <MenuItem
            icon="notifications-outline"
            title="Notifications"
            subtitle="Manage your alerts"
            iconColor="#F59E0B"
          />
          <MenuItem
            icon="moon-outline"
            title="Appearance"
            subtitle="Dark mode, font size"
            iconColor="#8B5CF6"
          />
          <MenuItem
            icon="language-outline"
            title="Language"
            subtitle="English"
            iconColor="#3B82F6"
          />
        </View>

        <View style={styles.menuSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Support
          </Text>
          <MenuItem
            icon="help-circle-outline"
            title="Help Center"
            iconColor="#10B981"
          />
          <MenuItem
            icon="document-text-outline"
            title="Terms of Service"
            iconColor="#6B7280"
          />
          <MenuItem
            icon="shield-checkmark-outline"
            title="Privacy Policy"
            iconColor="#6B7280"
          />
        </View>

        <View style={styles.menuSection}>
          <MenuItem
            icon="log-out-outline"
            title="Sign Out"
            showArrow={false}
            iconColor="#EF4444"
          />
        </View>

        <Text style={[styles.version, { color: colors.icon }]}>
          Version 1.0.0
        </Text>
      </ScrollView>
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
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  userInfo: {
    flex: 1,
    marginLeft: 16,
  },
  userName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
  },
  editButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: "500",
  },
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginTop: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  menuSection: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: "500",
  },
  menuSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  version: {
    textAlign: "center",
    fontSize: 12,
    marginTop: 24,
    marginBottom: 40,
  },
});
