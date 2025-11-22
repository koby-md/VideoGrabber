import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";
import * as Haptics from "expo-haptics";

interface FormatToggleProps {
  selected: "mp4" | "mp3";
  onSelect: (format: "mp4" | "mp3") => void;
}

export function FormatToggle({ selected, onSelect }: FormatToggleProps) {
  const { theme } = useTheme();

  const handleSelect = (format: "mp4" | "mp3") => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onSelect(format);
  };

  const formats: Array<{ value: "mp4" | "mp3"; label: string; icon: keyof typeof Feather.glyphMap }> = [
    { value: "mp4", label: "فيديو MP4", icon: "video" },
    { value: "mp3", label: "صوت MP3", icon: "music" },
  ];

  return (
    <View style={styles.container}>
      {formats.map((format) => {
        const isSelected = format.value === selected;
        return (
          <Pressable
            key={format.value}
            onPress={() => handleSelect(format.value)}
            style={({ pressed }) => [
              styles.option,
              {
                backgroundColor: isSelected ? theme.primary : theme.backgroundDefault,
                borderColor: isSelected ? theme.primary : theme.border,
              },
              pressed && { opacity: 0.7 },
            ]}
          >
            <Feather
              name={format.icon}
              size={18}
              color={isSelected ? theme.buttonText : theme.text}
            />
            <ThemedText
              style={[
                styles.optionText,
                { color: isSelected ? theme.buttonText : theme.text },
              ]}
            >
              {format.label}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  option: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  optionText: {
    fontSize: 15,
    fontWeight: "600",
  },
});
