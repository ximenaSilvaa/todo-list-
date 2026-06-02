import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from "@/lib/firebase";

const TOKEN_KEY = "auth_token";

export async function getToken(): Promise<string | null> {
  const current = auth.currentUser;
  if (current) {
    const fresh = await current.getIdToken();
    await AsyncStorage.setItem(TOKEN_KEY, fresh);
    return fresh;
  }
  return AsyncStorage.getItem(TOKEN_KEY);
}

export async function saveToken(token: string): Promise<void> {
  await AsyncStorage.setItem(TOKEN_KEY, token);
}

export async function clearToken(): Promise<void> {
  await AsyncStorage.removeItem(TOKEN_KEY);
}
