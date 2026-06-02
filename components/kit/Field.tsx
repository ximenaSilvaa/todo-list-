import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";
import { colors, fontFamily, radius, spacing, type } from "@/theme/tokens";

interface FieldProps extends TextInputProps {
  label?: string;
  variant?: "filled" | "outlined";
  containerStyle?: ViewStyle;
}

export function Field({
  label,
  variant = "outlined",
  multiline,
  style,
  containerStyle,
  ...inputProps
}: FieldProps) {
  const [focused, setFocused] = useState(false);
  const isFilled = variant === "filled";

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        {...inputProps}
        multiline={multiline}
        onFocus={(e) => {
          setFocused(true);
          inputProps.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          inputProps.onBlur?.(e);
        }}
        placeholderTextColor={colors.textTertiary}
        style={[
          styles.input,
          isFilled ? styles.filled : styles.outlined,
          focused && styles.focused,
          multiline && styles.multiline,
          style,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  label: {
    fontFamily: fontFamily.bodySemi,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.55,
    textTransform: "uppercase",
    color: colors.textSecondary,
  },
  input: {
    borderRadius: radius.md,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontFamily: fontFamily.body,
    fontSize: 16,
    color: colors.text,
  },
  filled: {
    backgroundColor: colors.surfaceFilled,
  },
  outlined: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  focused: {
    borderWidth: 1,
    borderColor: colors.brand,
  },
  multiline: {
    minHeight: 120,
    paddingTop: 16,
    textAlignVertical: "top",
  },
});

export { type };
