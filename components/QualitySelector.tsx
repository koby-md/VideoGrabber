import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";
import * as Haptics from "expo-haptics";

interface QualitySelectorProps {
  options: string[];
  selected: string;
  onSelect: (quality: string) => void;
}

export function QualitySelector({ options, selected, onSelect }: QualitySelectorProps) {
  const { theme } = useTheme();

  const handleSelect = (quality: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onSelect(quality);
  };

  return (
    <View style={styles.container}>
      {options.map((quality) => {
        const isSelected = quality === selected;
        return (
          <Pressable
            key={quality}
            onPress={() => handleSelect(quality)}
            style={({ pressed }) => [
              styles.option,
              {
                backgroundColor: isSelected ? theme.primary : theme.backgroundDefault,
                borderColor: isSelected ? theme.primary : theme.border,
              },
              pressed && { opacity: 0.7 },
            ]}
          >
            <ThemedText
              style={[
                styles.optionText,
                { color: isSelected ? theme.buttonText : theme.text },
              ]}
            >
              {quality}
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
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  option: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
  },
  optionText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
