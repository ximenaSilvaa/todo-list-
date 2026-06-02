import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { clearToken } from "@/services/auth/token";

export async function logout(): Promise<void> {
  await signOut(auth);
  await clearToken();
}
