import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { PharmacyProvider } from '../features/pharmacy/store';

export default function RootLayout() {
  return (
    <PharmacyProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#F6F9F7' },
        }}
      />
    </PharmacyProvider>
  );
}
