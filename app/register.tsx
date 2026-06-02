import { Button, Field } from "@/components/kit";
import { useAuth } from "@/context/AuthContext";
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

export default function RegisterScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  const { register, loading, error } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  async function handleRegister() {
    setLocalError(null);
    if (!fullName || !email || !password || !confirm) {
      setLocalError("Completa todos los campos.");
      return;
    }
    if (password !== confirm) {
      setLocalError("Las contraseñas no coinciden.");
      return;
    }

    if (password.length < 6) {
      setLocalError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    await register({
      fullName,
      email,
      password,
      passwordConfirmation: confirm,
    });
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 32 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.brand}>
          <View style={styles.logoCircle}>
            <Ionicons name="school" size={28} color={colors.white} />
          </View>
          <Text style={styles.wordmark}>EduTask</Text>
        </View>

        <Text style={[type.h2, styles.title]}>Crear cuenta</Text>
        <Text style={[type.body, styles.subtitle]}>
          Empieza a organizar tus tareas en segundos.
        </Text>

        <View style={styles.form}>
          <Field
            label="Nombre completo"
            variant="filled"
            placeholder="Tu nombre"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
          />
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
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <Field
            label="Repetir contraseña"
            variant="filled"
            placeholder="••••••••"
            value={confirm}
            onChangeText={setConfirm}
            secureTextEntry
          />

          {(localError || error) && (
            <Text style={styles.error}>{localError ?? error}</Text>
          )}

          <Button
            title="Registrarme"
            onPress={handleRegister}
            loading={loading}
            style={styles.submit}
          />
        </View>

        <Pressable
          onPress={() => router.replace("/login")}
          style={styles.linkWrap}
        >
          <Text style={styles.linkText}>
            ¿Ya tienes cuenta?{" "}
            <Text style={styles.linkStrong}>Inicia sesión</Text>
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
  brand: { alignItems: "center", marginBottom: spacing.xl, gap: spacing.md },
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
