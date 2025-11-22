import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DownloadsScreen from "@/screens/DownloadsScreen";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type DownloadsStackParamList = {
  Downloads: undefined;
};

const Stack = createNativeStackNavigator<DownloadsStackParamList>();

export default function DownloadsStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        ...getCommonScreenOptions({ theme, isDark }),
      }}
    >
      <Stack.Screen
        name="Downloads"
        component={DownloadsScreen}
        options={{ headerTitle: "التنزيلات" }}
      />
    </Stack.Navigator>
  );
}
