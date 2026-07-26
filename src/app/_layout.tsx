// isaac concepcion peralta 2023-1932
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShadowVisible: false }}>
        <Stack.Screen name="index" options={{ title: 'Ubicacion' }} />
        <Stack.Screen name="mapa" options={{ title: 'Mapa' }} />
      </Stack>
    </>
  );
}