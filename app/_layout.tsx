import { Stack } from "expo-router";
import "./global.css";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Pokédex" }} />
      <Stack.Screen
        name="details"
        options={{
          title: "Pokémon Details",
          headerBackButtonDisplayMode: "minimal",
        }}
      />
    </Stack>
  );
}
