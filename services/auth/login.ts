import { signInWithEmailAndPassword, User as FirebaseUser } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { saveToken } from "@/services/auth/token";

export async function login(
  email: string,
  password: string
): Promise<FirebaseUser> {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const token = await credential.user.getIdToken();
  await saveToken(token);
  return credential.user;
}
