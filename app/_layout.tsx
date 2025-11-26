import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native';
import { Colors } from '../constants/theme';

export default function Layout() {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 18,
        },
        headerShadowVisible: true,
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: 'Mis Notas Fotográficas', headerShown: false }}
      />
      <Stack.Screen
        name="create"
        options={{ title: 'Nueva Nota', headerShown: false }}
      />
      <Stack.Screen
        name="note/[id]"
        options={{ title: 'Detalle de Nota', headerShown: false }}
      />
      <Stack.Screen
        name="edit/[id]"
        options={{ title: 'Editar Nota', headerShown: false }}
      />
    </Stack>
  );
}
