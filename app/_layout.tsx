import { AuthProvider } from '@/context/AuthContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
  <GestureHandlerRootView style={{ flex: 1 }}>
    <AuthProvider>
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        />
        
        <Stack.Screen
          name="modal"
          options={{ presentation: 'modal', title: 'Modal' }}
        />
        <Stack.Screen
  name="images/index"
  options={{
    title: "Images",
  }}
/>

<Stack.Screen
  name="viewer/index"
  options={{
    headerShown: false,
  }}
/>

<Stack.Screen
  name="pdfs/index"
  options={{
    title: "PDFs",
  }}
/>

<Stack.Screen
  name="pdfviewer/index"
  options={{
    title: "PDF Viewer",
  }}
/>
<Stack.Screen
  name="documents/index"
  options={{
    title: "Documents",
  }}
/>
<Stack.Screen
  name="documentviewer/index"
  options={{
    title: "Document Viewer",
  }}
/>
<Stack.Screen
  name="notes/index"
  options={{
    title: "Notes",
  }}
/>
<Stack.Screen
  name="notes/create"
  options={{
    title: "Create Note",
  }}
/>
<Stack.Screen
  name="images/details"
  options={{
    title: "Image Details",
  }}
/>
<Stack.Screen
  name="search/index"
  options={{
    title: "Search",
  }}
/>

<Stack.Screen
  name="lock/index"
  options={{
    headerShown: false,
  }}
/>

<Stack.Screen
  name="lock/setup"
  options={{
    headerShown: false,
  }}
/>
<Stack.Screen
  name="settings/index"
  options={{
    title: "Settings", 
    headerShown: true,
  }}
/>

      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
    </AuthProvider>
  </GestureHandlerRootView>
);
}
