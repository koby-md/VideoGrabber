import React from "react";
import { View, StyleSheet } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";
import type { Platform } from "@/utils/videoHelpers";

interface PlatformBadgeProps {
  platform: Platform;
  size?: "small" | "medium";
}

export function PlatformBadge({ platform, size = "medium" }: PlatformBadgeProps) {
  const { theme } = useTheme();

  const getIconAndColor = () => {
    switch (platform) {
      case "youtube":
        return { icon: "youtube" as const, color: theme.youtube };
      case "instagram":
        return { icon: "instagram" as const, color: theme.instagram };
      case "facebook":
        return { icon: "facebook" as const, color: theme.facebook };
      case "tiktok":
        return { icon: "music" as const, color: theme.tiktok };
      default:
        return { icon: "link" as const, color: theme.textSecondary };
    }
  };

  const { icon, color } = getIconAndColor();
  const isSmall = size === "small";

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
        isSmall && styles.badgeSmall,
      ]}
    >
      <Feather name={icon} size={isSmall ? 12 : 14} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
  },
  badgeSmall: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
  },
});
