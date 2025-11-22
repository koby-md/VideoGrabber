import React, { useState, useEffect, useCallback } from "react";
import { View, StyleSheet, Alert, RefreshControl } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ScreenFlatList } from "@/components/ScreenFlatList";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { DownloadCard } from "@/components/DownloadCard";
import { getDownloads, deleteDownload } from "@/utils/storage";
import type { Download } from "@/utils/storage";
import * as Haptics from "expo-haptics";
import { useFocusEffect } from "@react-navigation/native";

export default function DownloadsScreen() {
  const { theme } = useTheme();
  const [downloads, setDownloads] = useState<Download[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadDownloads();
    }, [])
  );

  const loadDownloads = async () => {
    const data = await getDownloads();
    setDownloads(data);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadDownloads();
    setIsRefreshing(false);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDownload(id);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      await loadDownloads();
    } catch (error) {
      Alert.alert("خطأ", "فشل حذف الملف");
    }
  };

  const handleOpen = (download: Download) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Alert.alert(
      download.title,
      `الملف: ${download.filePath}\nالجودة: ${download.quality}\nالصيغة: ${download.format.toUpperCase()}`,
      [{ text: "حسناً" }]
    );
  };

  const renderItem = ({ item }: { item: Download }) => (
    <DownloadCard download={item} onDelete={handleDelete} onOpen={handleOpen} />
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Feather name="folder" size={80} color={theme.textSecondary} />
      <ThemedText style={styles.emptyTitle}>لا توجد تنزيلات</ThemedText>
      <ThemedText style={styles.emptySubtitle}>
        ابدأ بتنزيل الفيديوهات من الشاشة الرئيسية
      </ThemedText>
    </View>
  );

  return (
    <ScreenFlatList
      data={downloads}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={renderEmpty}
      contentContainerStyle={styles.listContent}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={handleRefresh}
          tintColor={theme.primary}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    padding: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["5xl"],
    gap: Spacing.md,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
  },
  emptySubtitle: {
    fontSize: 15,
    opacity: 0.6,
    textAlign: "center",
    paddingHorizontal: Spacing["3xl"],
  },
});
