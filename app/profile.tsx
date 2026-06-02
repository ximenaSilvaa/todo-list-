import { AppHeader, Avatar, Button, Tag } from "@/components/kit";
import { useAuth } from "@/hooks/use-auth";
import { User } from "@/services/types";
import { getProfile } from "@/services/user/getProfile";
import { colors, radius, shadow, spacing, type } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();

  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const name = profile?.fullName ?? user?.displayName ?? "Usuario";
  const email = profile?.email ?? user?.email ?? "";

  return (
    <View style={styles.screen}>
      <AppHeader variant="back" title="Perfil" />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + spacing.section },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.identity}>
          <Avatar name={name} size={80} />
          {loading ? (
            <ActivityIndicator
              color={colors.brand}
              style={{ marginTop: spacing.md }}
            />
          ) : (
            <>
              <Text style={[type.h4, styles.name]}>{name}</Text>
              <Text style={type.bodySm}>{email}</Text>
              <Tag
                label="Estudiante"
                tone="brand"
                style={{ marginTop: spacing.sm }}
              />
            </>
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <View style={styles.accentBar} />
            <Text style={type.h5}>Sobre el proyecto</Text>
          </View>
          <View style={[styles.card, shadow.card]}>
            <Text style={[type.body, styles.lead]}>
              EduTask es una app de gestión de tareas académicas pensada para el
              ecosistema de React Native.
            </Text>
            <Text style={[type.bodySm, styles.cardBody]}>
              A diferencia de otras herramientas de productividad, este proyecto
              sirve como base para aprender manejo de estado, navegación y
              consumo de una API real con autenticación.
            </Text>
            <View style={styles.tagRow}>
              <Tag label="React Native" tone="blue" />
              <Tag label="Expo Router" tone="blue" />
              <Tag label="Quarkus API" tone="green" />
            </View>
          </View>
        </View>

        <Button
          title="Cerrar sesión"
          variant="secondary"
          onPress={logout}
          icon={<LogoutIcon />}
          style={styles.logout}
        />
      </ScrollView>
    </View>
  );
}

function LogoutIcon() {
  return <Ionicons name="log-out-outline" size={18} color={colors.text} />;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.screenX, gap: spacing.section },
  identity: { alignItems: "center", paddingTop: spacing.lg, gap: spacing.xs },
  name: { marginTop: spacing.md },
  section: { gap: spacing.md },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  accentBar: {
    width: 6,
    height: 24,
    borderRadius: radius.pill,
    backgroundColor: colors.brand,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.xl,
    gap: spacing.md,
  },
  lead: { fontFamily: type.label.fontFamily, color: colors.brand },
  cardBody: { color: colors.textSecondary },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  logout: { marginTop: spacing.sm },
});
