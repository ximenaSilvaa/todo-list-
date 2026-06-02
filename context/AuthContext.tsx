import { auth } from "@/lib/firebase";
import { login as loginService } from "@/services/auth/login";
import { logout as logoutService } from "@/services/auth/logout";
import { register as registerService } from "@/services/auth/register";
import { saveToken } from "@/services/auth/token";
import { RegisterUserDto } from "@/services/types";
import { User as FirebaseUser, onAuthStateChanged } from "firebase/auth";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface AuthContextValue {
  user: FirebaseUser | null;
  token: string | null;
  isAuthenticated: boolean;
  initializing: boolean;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<FirebaseUser | null>;
  register: (data: RegisterUserDto) => Promise<boolean>;
  logout: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [initializing, setInitializing] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const fresh = await firebaseUser.getIdToken();
        await saveToken(fresh);
        setToken(fresh);
      } else {
        setToken(null);
      }
      setInitializing(false);
    });
    return unsubscribe;
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const fbUser = await loginService(email, password);
      return fbUser;
    } catch (e) {
      setError(mapError(e));
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (data: RegisterUserDto) => {
    setLoading(true);
    setError(null);
    try {
      await registerService(data);
      await loginService(data.email, data.password);
      return true;
    } catch (e) {
      setError(mapRegisterError(e));
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await logoutService();
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: !!user,
      initializing,
      loading,
      error,
      login,
      register,
      logout,
      clearError,
    }),
    [
      user,
      token,
      initializing,
      loading,
      error,
      login,
      register,
      logout,
      clearError,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  }
  return ctx;
}

function mapError(e: unknown): string {
  const code = (e as { code?: string })?.code;
  if (code) {
    switch (code) {
      case "auth/invalid-email":
        return "El email no es válido.";
      case "auth/invalid-credential":
      case "auth/wrong-password":
      case "auth/user-not-found":
        return "Email o contraseña incorrectos.";
      case "auth/email-already-in-use":
        return "Ya existe una cuenta con ese email.";
      case "auth/weak-password":
        return "La contraseña debe tener al menos 6 caracteres.";
      case "auth/too-many-requests":
        return "Demasiados intentos. Prueba más tarde.";
    }
  }
  const message = (e as { message?: string })?.message;
  return message || "Ocurrió un error. Intenta de nuevo.";
}

function mapRegisterError(e: unknown): string {
  const status = (e as { status?: number })?.status;
  if (status === 500) {
    return "No pudimos crear la cuenta. Es posible que ese email ya esté registrado: prueba iniciar sesión.";
  }
  return mapError(e);
}
