import { StyleSheet, Text, View, ViewStyle } from "react-native";
import { colors, radius, type } from "@/theme/tokens";

type Tone = "blue" | "green" | "brand" | "neutral" | "danger";

const TONES: Record<Tone, { bg: string; fg: string }> = {
  blue: { bg: colors.tagBlueBg, fg: colors.tagBlueText },
  green: { bg: colors.tagGreenBg, fg: colors.tagGreenText },
  brand: { bg: "rgba(0,91,191,0.1)", fg: colors.brand },
  neutral: { bg: colors.border, fg: colors.textSecondary },
  danger: { bg: colors.dangerTint, fg: colors.danger },
};

export function Tag({
  label,
  tone = "blue",
  style,
}: {
  label: string;
  tone?: Tone;
  style?: ViewStyle;
}) {
  const c = TONES[tone];
  return (
    <View style={[styles.pill, { backgroundColor: c.bg }, style]}>
      <Text style={[type.tag, { color: c.fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: "flex-start",
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
});
