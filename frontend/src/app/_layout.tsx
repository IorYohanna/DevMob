
import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="login" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="vendeur/[id]" options={{ headerShown: true, title: "Détail vendeur" }} />
        <Stack.Screen name="vendeur/form" options={{ headerShown: true, title: "Vendeur" }} />
      </Stack>
    </AuthProvider>
  );
}