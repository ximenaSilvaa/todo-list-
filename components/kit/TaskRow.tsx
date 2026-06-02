import { memo, ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, shadow, spacing, type } from "@/theme/tokens";

interface TaskRowProps {
  title: string;
  subtitle?: string;
  completed: boolean;
  onToggle?: () => void;
  onPress?: () => void;
  accent?: string;
  right?: ReactNode;
}

function TaskRowBase({
  title,
  subtitle,
  completed,
  onToggle,
  onPress,
  accent,
  right,
}: TaskRowProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        shadow.card,
        completed && styles.rowDone,
        pressed && { opacity: 0.92 },
      ]}
    >
      {accent && !completed ? (
        <View style={[styles.accent, { backgroundColor: accent }]} />
      ) : null}

      <View style={styles.inner}>
        <Pressable onPress={onToggle} hitSlop={8} style={styles.checkboxHit}>
          <View style={[styles.checkbox, completed && styles.checkboxDone]}>
            {completed && <Ionicons name="checkmark" size={15} color={colors.white} />}
          </View>
        </Pressable>

        <View style={styles.texts}>
          <Text
            style={[type.label, completed && styles.titleDone]}
            numberOfLines={1}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text
              style={[type.meta, styles.subtitle, completed && styles.subtitleDone]}
              numberOfLines={2}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>

        {right ?? (
          <Ionicons name="chevron-forward" size={18} color={colors.borderStrong} />
        )}
      </View>
    </Pressable>
  );
}

export const TaskRow = memo(TaskRowBase);

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    overflow: "hidden",
  },
  rowDone: { backgroundColor: colors.successTint, opacity: 0.85 },
  accent: { width: 4 },
  inner: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.lg,
  },
  checkboxHit: { padding: 2 },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: radius.sm,
    borderWidth: 2,
    borderColor: colors.borderStrong,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxDone: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  texts: { flex: 1, gap: 2 },
  subtitle: { color: colors.textSecondary },
  titleDone: {
    textDecorationLine: "line-through",
    color: colors.textSecondary,
  },
  subtitleDone: { opacity: 0.6 },
});
