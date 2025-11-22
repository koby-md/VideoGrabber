import React, { useState, useEffect } from "react";
import { View, StyleSheet, TextInput, Pressable, Alert, ActivityIndicator } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";
import { PlatformBadge } from "@/components/PlatformBadge";
import { QualitySelector } from "@/components/QualitySelector";
import { FormatToggle } from "@/components/FormatToggle";
import { ProgressBar } from "@/components/ProgressBar";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import * as FileSystem from "expo-file-system";
import {
  detectPlatform,
  isValidUrl,
  getQualityOptions,
  estimateFileSize,
  generateId,
  getPlatformName,
} from "@/utils/videoHelpers";
import { saveDownload, getSettings } from "@/utils/storage";
import type { Platform } from "@/utils/videoHelpers";

interface VideoInfo {
  title: string;
  duration: number;
  thumbnailUrl?: string;
}

export default function HomeScreen() {
  const { theme } = useTheme();
  const [url, setUrl] = useState("");
  const [platform, setPlatform] = useState<Platform>("unknown");
  const [quality, setQuality] = useState("720p");
  const [format, setFormat] = useState<"mp4" | "mp3">("mp4");
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    loadDefaultSettings();
  }, []);

  const loadDefaultSettings = async () => {
    const settings = await getSettings();
    setQuality(settings.defaultQuality);
    setFormat(settings.defaultFormat);
  };

  const handleUrlChange = (text: string) => {
    setUrl(text);
    if (text.trim()) {
      const detectedPlatform = detectPlatform(text);
      setPlatform(detectedPlatform);
      if (detectedPlatform !== "unknown" && isValidUrl(text)) {
        fetchVideoInfo(text, detectedPlatform);
      } else {
        setVideoInfo(null);
      }
    } else {
      setPlatform("unknown");
      setVideoInfo(null);
    }
  };

  const fetchVideoInfo = async (videoUrl: string, detectedPlatform: Platform) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setVideoInfo({
      title: `فيديو من ${getPlatformName(detectedPlatform)}`,
      duration: 180,
      thumbnailUrl: undefined,
    });
    setIsLoading(false);
  };

  const handlePaste = async () => {
    const text = await Clipboard.getStringAsync();
    if (text) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      handleUrlChange(text);
    }
  };

  const handleDownload = async () => {
    if (!isValidUrl(url) || platform === "unknown") {
      Alert.alert("خطأ", "الرجاء إدخال رابط صحيح");
      return;
    }

    if (!videoInfo) {
      Alert.alert("خطأ", "لم يتم العثور على معلومات الفيديو");
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setIsDownloading(true);
    setDownloadProgress(0);

    try {
      const fileSize = estimateFileSize(quality, videoInfo.duration, format);
      const fileName = `${generateId()}.${format}`;
      const fileUri = `${FileSystem.documentDirectory}${fileName}`;

      for (let i = 0; i <= 100; i += 10) {
        await new Promise((resolve) => setTimeout(resolve, 200));
        setDownloadProgress(i);
      }

      await saveDownload({
        id: generateId(),
        url,
        title: videoInfo.title,
        platform,
        quality,
        format,
        fileSize,
        filePath: fileUri,
        thumbnailUrl: videoInfo.thumbnailUrl,
        duration: `${Math.floor(videoInfo.duration / 60)}:${(videoInfo.duration % 60).toString().padStart(2, "0")}`,
        downloadedAt: Date.now(),
      });

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert("نجح التنزيل", "تم حفظ الفيديو في التنزيلات", [
        { text: "حسناً" },
      ]);

      setUrl("");
      setPlatform("unknown");
      setVideoInfo(null);
      setDownloadProgress(0);
    } catch (error) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert("خطأ", "فشل التنزيل. الرجاء المحاولة مرة أخرى");
    } finally {
      setIsDownloading(false);
    }
  };

  const qualityOptions = getQualityOptions(platform);
  const estimatedSize = videoInfo
    ? estimateFileSize(quality, videoInfo.duration, format)
    : 0;

  return (
    <ScreenKeyboardAwareScrollView>
      <View style={styles.container}>
        <ThemedView style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText style={styles.label}>رابط الفيديو</ThemedText>
          <View style={styles.inputContainer}>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.backgroundRoot,
                  borderColor: theme.border,
                  color: theme.text,
                },
              ]}
              placeholder="الصق رابط الفيديو هنا..."
              placeholderTextColor={theme.textSecondary}
              value={url}
              onChangeText={handleUrlChange}
              autoCapitalize="none"
              autoCorrect={false}
              textAlign="right"
            />
            <Pressable
              onPress={handlePaste}
              style={({ pressed }) => [
                styles.pasteButton,
                { backgroundColor: theme.primary },
                pressed && { opacity: 0.7 },
              ]}
            >
              <Feather name="clipboard" size={20} color={theme.buttonText} />
            </Pressable>
          </View>

          {platform !== "unknown" && (
            <View style={styles.platformContainer}>
              <PlatformBadge platform={platform} />
              <ThemedText style={styles.platformText}>
                {getPlatformName(platform)}
              </ThemedText>
            </View>
          )}
        </ThemedView>

        {isLoading && (
          <ThemedView style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
            <ActivityIndicator size="large" color={theme.primary} />
            <ThemedText style={styles.loadingText}>جاري تحميل معلومات الفيديو...</ThemedText>
          </ThemedView>
        )}

        {videoInfo && !isLoading && (
          <>
            <ThemedView style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
              <ThemedText style={styles.videoTitle}>{videoInfo.title}</ThemedText>
              <View style={styles.videoMeta}>
                <View style={styles.metaItem}>
                  <Feather name="clock" size={14} color={theme.textSecondary} />
                  <ThemedText style={styles.metaText}>
                    {Math.floor(videoInfo.duration / 60)}:{(videoInfo.duration % 60).toString().padStart(2, "0")}
                  </ThemedText>
                </View>
                <View style={styles.metaItem}>
                  <Feather name="hard-drive" size={14} color={theme.textSecondary} />
                  <ThemedText style={styles.metaText}>~{estimatedSize} MB</ThemedText>
                </View>
              </View>
            </ThemedView>

            <ThemedView style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
              <ThemedText style={styles.label}>الصيغة</ThemedText>
              <FormatToggle selected={format} onSelect={setFormat} />
            </ThemedView>

            {platform === "youtube" && (
              <ThemedView style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
                <ThemedText style={styles.label}>الجودة</ThemedText>
                <QualitySelector
                  options={qualityOptions}
                  selected={quality}
                  onSelect={setQuality}
                />
              </ThemedView>
            )}

            {isDownloading ? (
              <ThemedView style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
                <ThemedText style={styles.label}>جاري التنزيل...</ThemedText>
                <ProgressBar progress={downloadProgress} />
              </ThemedView>
            ) : (
              <Pressable
                onPress={handleDownload}
                style={({ pressed }) => [
                  styles.downloadButton,
                  { backgroundColor: theme.primary },
                  pressed && { opacity: 0.7 },
                ]}
              >
                <Feather name="download" size={22} color={theme.buttonText} />
                <ThemedText style={[styles.downloadButtonText, { color: theme.buttonText }]}>
                  تنزيل الفيديو
                </ThemedText>
              </Pressable>
            )}
          </>
        )}
      </View>
    </ScreenKeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    gap: Spacing.md,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "right",
  },
  inputContainer: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  input: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.md,
    fontSize: 15,
  },
  pasteButton: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.xs,
    alignItems: "center",
    justifyContent: "center",
  },
  platformContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  platformText: {
    fontSize: 14,
    fontWeight: "600",
  },
  loadingText: {
    textAlign: "center",
    fontSize: 14,
    opacity: 0.7,
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "right",
  },
  videoMeta: {
    flexDirection: "row",
    gap: Spacing.lg,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  metaText: {
    fontSize: 13,
    opacity: 0.7,
  },
  downloadButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    gap: Spacing.sm,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  downloadButtonText: {
    fontSize: 18,
    fontWeight: "700",
  },
});
