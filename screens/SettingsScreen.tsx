import React, { useState, useEffect } from "react";
import { View, StyleSheet, TextInput, Pressable, Alert, Switch } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";
import { getSettings, saveSettings, clearAllDownloads } from "@/utils/storage";
import type { UserSettings } from "@/utils/storage";
import * as Haptics from "expo-haptics";

export default function SettingsScreen() {
  const { theme } = useTheme();
  const [settings, setSettings] = useState<UserSettings>({
    displayName: "مستخدم",
    defaultQuality: "720p",
    defaultFormat: "mp4",
    language: "ar",
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const data = await getSettings();
    setSettings(data);
  };

  const handleSaveSettings = async (newSettings: UserSettings) => {
    try {
      await saveSettings(newSettings);
      setSettings(newSettings);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      Alert.alert("خطأ", "فشل حفظ الإعدادات");
    }
  };

  const handleClearCache = () => {
    Alert.alert(
      "مسح ذاكرة التخزين المؤقت",
      "هل أنت متأكد من حذف جميع التنزيلات؟ لا يمكن التراجع عن هذا الإجراء.",
      [
        { text: "إلغاء", style: "cancel" },
        {
          text: "مسح",
          style: "destructive",
          onPress: async () => {
            try {
              await clearAllDownloads();
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              Alert.alert("تم", "تم مسح جميع التنزيلات");
            } catch (error) {
              Alert.alert("خطأ", "فشل مسح التنزيلات");
            }
          },
        },
      ]
    );
  };

  const qualityOptions = ["144p", "360p", "720p", "1080p"];

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <ThemedView style={[styles.section, { backgroundColor: theme.backgroundDefault }]}>
          <View style={styles.avatarContainer}>
            <View
              style={[
                styles.avatar,
                { backgroundColor: theme.primary },
              ]}
            >
              <Feather name="user" size={40} color={theme.buttonText} />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>الاسم</ThemedText>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.backgroundRoot,
                  borderColor: theme.border,
                  color: theme.text,
                },
              ]}
              placeholder="اسم المستخدم"
              placeholderTextColor={theme.textSecondary}
              value={settings.displayName}
              onChangeText={(text) => {
                const newSettings = { ...settings, displayName: text };
                setSettings(newSettings);
              }}
              onBlur={() => handleSaveSettings(settings)}
              textAlign="right"
            />
          </View>
        </ThemedView>

        <ThemedView style={[styles.section, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText style={styles.sectionTitle}>التفضيلات</ThemedText>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>الجودة الافتراضية</ThemedText>
            <View style={styles.qualityGrid}>
              {qualityOptions.map((quality) => {
                const isSelected = quality === settings.defaultQuality;
                return (
                  <Pressable
                    key={quality}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      const newSettings = { ...settings, defaultQuality: quality };
                      handleSaveSettings(newSettings);
                    }}
                    style={({ pressed }) => [
                      styles.qualityOption,
                      {
                        backgroundColor: isSelected ? theme.primary : theme.backgroundRoot,
                        borderColor: isSelected ? theme.primary : theme.border,
                      },
                      pressed && { opacity: 0.7 },
                    ]}
                  >
                    <ThemedText
                      style={[
                        styles.qualityText,
                        { color: isSelected ? theme.buttonText : theme.text },
                      ]}
                    >
                      {quality}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <ThemedText style={styles.label}>الصيغة الافتراضية</ThemedText>
                <ThemedText style={styles.settingSubtext}>
                  {settings.defaultFormat === "mp4" ? "فيديو MP4" : "صوت MP3"}
                </ThemedText>
              </View>
              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  const newFormat = settings.defaultFormat === "mp4" ? "mp3" : "mp4";
                  const newSettings = { ...settings, defaultFormat: newFormat };
                  handleSaveSettings(newSettings);
                }}
                style={({ pressed }) => [
                  styles.formatButton,
                  { backgroundColor: theme.primary },
                  pressed && { opacity: 0.7 },
                ]}
              >
                <Feather
                  name={settings.defaultFormat === "mp4" ? "video" : "music"}
                  size={18}
                  color={theme.buttonText}
                />
              </Pressable>
            </View>
          </View>
        </ThemedView>

        <ThemedView style={[styles.section, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText style={styles.sectionTitle}>التخزين</ThemedText>

          <Pressable
            onPress={handleClearCache}
            style={({ pressed }) => [
              styles.clearButton,
              { borderColor: theme.error },
              pressed && { opacity: 0.7, backgroundColor: theme.backgroundSecondary },
            ]}
          >
            <Feather name="trash-2" size={20} color={theme.error} />
            <ThemedText style={[styles.clearButtonText, { color: theme.error }]}>
              مسح جميع التنزيلات
            </ThemedText>
          </Pressable>
        </ThemedView>

        <ThemedView style={[styles.section, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText style={styles.sectionTitle}>حول التطبيق</ThemedText>

          <View style={styles.aboutRow}>
            <ThemedText style={styles.aboutLabel}>الإصدار</ThemedText>
            <ThemedText style={styles.aboutValue}>1.0.0</ThemedText>
          </View>

          <View style={styles.aboutRow}>
            <ThemedText style={styles.aboutLabel}>المطور</ThemedText>
            <ThemedText style={styles.aboutValue}>تطبيق تنزيل الفيديوهات</ThemedText>
          </View>
        </ThemedView>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  section: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    gap: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "right",
  },
  avatarContainer: {
    alignItems: "center",
    paddingVertical: Spacing.md,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  inputGroup: {
    gap: Spacing.sm,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    textAlign: "right",
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.md,
    fontSize: 15,
  },
  qualityGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  qualityOption: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
  },
  qualityText: {
    fontSize: 14,
    fontWeight: "600",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  settingInfo: {
    flex: 1,
    gap: Spacing.xs,
  },
  settingSubtext: {
    fontSize: 13,
    opacity: 0.6,
  },
  formatButton: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.xs,
    alignItems: "center",
    justifyContent: "center",
  },
  clearButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.xs,
    borderWidth: 2,
    gap: Spacing.sm,
  },
  clearButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  aboutRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  aboutLabel: {
    fontSize: 15,
  },
  aboutValue: {
    fontSize: 15,
    opacity: 0.7,
  },
});
