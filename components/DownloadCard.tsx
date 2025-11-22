import React from "react";
import { View, StyleSheet, Pressable, Alert } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";
import { PlatformBadge } from "@/components/PlatformBadge";
import type { Download } from "@/utils/storage";
import { formatFileSize, getPlatformName } from "@/utils/videoHelpers";
import * as Haptics from "expo-haptics";

interface DownloadCardProps {
  download: Download;
  onDelete: (id: string) => void;
  onOpen: (download: Download) => void;
}

export function DownloadCard({ download, onDelete, onOpen }: DownloadCardProps) {
  const { theme } = useTheme();

  const handleLongPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      download.title,
      "ماذا تريد أن تفعل؟",
      [
        {
          text: "فتح",
          onPress: () => onOpen(download),
        },
        {
          text: "حذف",
          onPress: () => {
            Alert.alert(
              "تأكيد الحذف",
              "هل أنت متأكد من حذف هذا الملف؟",
              [
                { text: "إلغاء", style: "cancel" },
                {
                  text: "حذف",
                  style: "destructive",
                  onPress: () => onDelete(download.id),
                },
              ]
            );
          },
          style: "destructive",
        },
        { text: "إلغاء", style: "cancel" },
      ]
    );
  };

  const date = new Date(download.downloadedAt);
  const formattedDate = date.toLocaleDateString("ar-SA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Pressable
      onPress={() => onOpen(download)}
      onLongPress={handleLongPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
        pressed && { opacity: 0.7 },
      ]}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <PlatformBadge platform={download.platform} size="small" />
          <View style={styles.formatBadge}>
            <ThemedText style={styles.formatText}>{download.format.toUpperCase()}</ThemedText>
          </View>
        </View>

        <ThemedText style={styles.title} numberOfLines={2}>
          {download.title}
        </ThemedText>

        <View style={styles.footer}>
          <View style={styles.infoRow}>
            <Feather name="monitor" size={12} color={theme.textSecondary} />
            <ThemedText style={styles.infoText}>{download.quality}</ThemedText>
          </View>
          <View style={styles.infoRow}>
            <Feather name="hard-drive" size={12} color={theme.textSecondary} />
            <ThemedText style={styles.infoText}>{formatFileSize(download.fileSize * 1024)}</ThemedText>
          </View>
          <View style={styles.infoRow}>
            <Feather name="calendar" size={12} color={theme.textSecondary} />
            <ThemedText style={styles.infoText}>{formattedDate}</ThemedText>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginBottom: Spacing.md,
    overflow: "hidden",
  },
  content: {
    padding: Spacing.md,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  formatBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  formatText: {
    fontSize: 10,
    fontWeight: "600",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: Spacing.sm,
  },
  footer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  infoText: {
    fontSize: 12,
    opacity: 0.7,
  },
});
