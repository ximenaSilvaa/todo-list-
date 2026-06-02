import { Button, Field } from "@/components/kit";
import { useAuth } from "@/hooks/use-auth";
import { colors, fontFamily, spacing, type } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const { login, loading, error } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  async function handleLogin() {
    setLocalError(null);
    if (!email || !password) {
      setLocalError("Completa todos los campos.");
      return;
    }
    const user = await login(email, password);
    if (user) router.replace("/(tabs)");
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 48, paddingBottom: insets.bottom + 32 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.brand}>
          <View style={styles.logoCircle}>
            <Ionicons name="school" size={28} color={colors.white} />
          </View>
          <Text style={styles.wordmark}>EduTask</Text>
        </View>

        <Text style={[type.h2, styles.title]}>Bienvenido de vuelta</Text>
        <Text style={[type.body, styles.subtitle]}>
          Inicia sesión para continuar con tus tareas.
        </Text>

        <View style={styles.form}>
          <Field
            label="Email"
            variant="filled"
            placeholder="tu@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          <Field
            label="Contraseña"
            variant="filled"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {(localError || error) && (
            <Text style={styles.error}>{localError ?? error}</Text>
          )}

          <Button
            title="Entrar"
            onPress={handleLogin}
            loading={loading}
            style={styles.submit}
          />
        </View>

        <Pressable
          onPress={() => router.replace("/register")}
          style={styles.linkWrap}
        >
          <Text style={styles.linkText}>
            ¿No tienes cuenta? <Text style={styles.linkStrong}>Regístrate</Text>
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.screenX,
  },
  brand: {
    alignItems: "center",
    marginBottom: spacing.section,
    gap: spacing.md,
  },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: 9999,
    backgroundColor: colors.brand,
    alignItems: "center",
    justifyContent: "center",
  },
  wordmark: {
    fontFamily: fontFamily.display,
    fontSize: 24,
    letterSpacing: -1,
    color: colors.brandDeep,
  },
  title: { textAlign: "center" },
  subtitle: {
    textAlign: "center",
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  form: { gap: spacing.lg },
  error: { ...type.bodySm, color: colors.danger, textAlign: "center" },
  submit: { marginTop: spacing.sm },
  linkWrap: { marginTop: spacing.xl, alignItems: "center" },
  linkText: { ...type.bodySm, color: colors.textSecondary },
  linkStrong: { fontFamily: fontFamily.bodySemi, color: colors.brand },
});
