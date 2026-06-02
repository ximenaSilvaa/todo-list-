import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { colors, fontFamily, spacing, type } from "@/theme/tokens";
import { Avatar } from "./Avatar";

interface AppHeaderProps {
  variant?: "brand" | "back";
  title?: string;
  userName?: string | null;
  onBack?: () => void;
  right?: ReactNode;
  action?: ReactNode;
}

export function AppHeader({
  variant = "brand",
  title,
  userName,
  onBack,
  right,
  action,
}: AppHeaderProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.bar, { paddingTop: insets.top + spacing.md }]}>
      {variant === "brand" ? (
        <>
          <View style={styles.brandRow}>
            <Ionicons name="school" size={24} color={colors.brandDeep} />
            <Text style={styles.wordmark}>EduTask</Text>
          </View>
          <View style={styles.rightRow}>
            {action}
            {right ?? (
              <Pressable onPress={() => router.push("/profile")} hitSlop={8}>
                <Avatar name={userName} />
              </Pressable>
            )}
          </View>
        </>
      ) : (
        <>
          <View style={styles.backRow}>
            <Pressable
              onPress={onBack ?? (() => router.back())}
              hitSlop={8}
              style={styles.backBtn}
            >
              <Ionicons name="chevron-back" size={22} color={colors.textSecondary} />
            </Pressable>
            <Text style={[type.h5, styles.title]} numberOfLines={1}>
              {title}
            </Text>
          </View>
          {right}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.screenX,
    paddingBottom: spacing.md,
    backgroundColor: colors.background,
  },
  brandRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  rightRow: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  wordmark: {
    fontFamily: fontFamily.display,
    fontSize: 20,
    letterSpacing: -1,
    color: colors.brandDeep,
  },
  backRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm, flex: 1 },
  backBtn: { padding: 4, marginLeft: -4 },
  title: { flexShrink: 1 },
});
