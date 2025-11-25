import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { router, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { QueryClientProvider } from "@tanstack/react-query";
import { Text } from "react-native";
import { queryClient } from "@/lib/utils";


// import { useColorScheme } from "@/hooks/use-color-scheme";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  // const colorScheme = useColorScheme();

  return (
    // <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
    <QueryClientProvider client={queryClient}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="CreateUpdateReminder"
          options={{
            presentation: "modal",
            headerTitle: "New Reminder",
            headerLeft: () => (
              <Text
                style={{ color: "#0E7AFE", fontSize: 16 }}
                onPress={() => router.back()}
              >
                Cancel
              </Text>
            ),
          }}
        />
      </Stack>
      <StatusBar style="auto" />
    </QueryClientProvider>
    // </ThemeProvider>
  );
}
