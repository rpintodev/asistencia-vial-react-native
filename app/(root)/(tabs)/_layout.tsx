import { Stack } from 'expo-router';

const Layout = () => {

  return (
      <Stack>
        <Stack.Screen name="home-admin" options={{ headerShown: false }} />
        <Stack.Screen name="home-driver" options={{ headerShown: false }} />
        <Stack.Screen name="rides" options={{ headerShown: false }} />
        <Stack.Screen name="user" options={{ headerShown: false }} />
      </Stack>
  );
}

export default Layout;