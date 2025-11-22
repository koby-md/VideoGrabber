import React, { useEffect } from "react";
import { View, StyleSheet } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";

interface ProgressBarProps {
  progress: number;
  showPercentage?: boolean;
}

export function ProgressBar({ progress, showPercentage = true }: ProgressBarProps) {
  const { theme } = useTheme();
  const animatedProgress = useSharedValue(0);

  useEffect(() => {
    animatedProgress.value = withSpring(progress, {
      damping: 15,
      stiffness: 100,
    });
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: `${animatedProgress.value}%`,
    };
  });

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.track,
          { backgroundColor: theme.backgroundSecondary },
        ]}
      >
        <Animated.View
          style={[
            styles.fill,
            { backgroundColor: theme.accent },
            animatedStyle,
          ]}
        />
      </View>
      {showPercentage ? (
        <ThemedText style={styles.percentage}>{Math.round(progress)}%</ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  track: {
    flex: 1,
    height: 8,
    borderRadius: BorderRadius.xs,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: BorderRadius.xs,
  },
  percentage: {
    fontSize: 14,
    fontWeight: "600",
    minWidth: 40,
    textAlign: "right",
  },
});
