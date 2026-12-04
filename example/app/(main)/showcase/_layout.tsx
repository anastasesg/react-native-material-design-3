import { Stack } from 'expo-router';

/** The showcase screens draw their own app bars, so the stack shows no header. */
export default function ShowcaseLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
