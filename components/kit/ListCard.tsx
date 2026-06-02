import { memo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, fontFamily, radius, shadow, spacing, type } from "@/theme/tokens";
import { ProgressBar } from "./ProgressBar";

interface ListCardProps {
  title: string;
  subtitle?: string;
  accent: string;
  progress: number;
  meta?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
}

function ListCardBase({
  title,
  subtitle,
  accent,
  progress,
  meta,
  icon = "folder-open",
  onPress,
}: ListCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, shadow.soft, pressed && styles.pressed]}
    >
      <View style={[styles.accent, { backgroundColor: accent }]} />

      <View style={styles.body}>
        <View style={styles.topRow}>
          <View style={[styles.iconCircle, { backgroundColor: accent + "1A" }]}>
            <Ionicons name={icon} size={18} color={accent} />
          </View>
          <Text style={[type.meta, styles.percent, { color: accent }]}>{progress}%</Text>
        </View>

        <Text style={[type.h4, styles.title]} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={[type.bodySm, styles.subtitle]} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}

        <ProgressBar value={progress} />

        {meta ? <Text style={[type.meta, styles.meta]}>{meta}</Text> : null}
      </View>
    </Pressable>
  );
}

export const ListCard = memo(ListCardBase);

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    overflow: "hidden",
  },
  pressed: { opacity: 0.92 },
  accent: { width: 4 },
  body: { flex: 1, padding: spacing.lg, gap: spacing.sm },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  percent: { fontFamily: fontFamily.bodyBold, fontSize: 14 },
  title: { marginTop: spacing.xs },
  subtitle: { color: colors.textSecondary, marginBottom: spacing.xs },
  meta: { color: colors.textTertiary, marginTop: spacing.xs },
});
