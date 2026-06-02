import { Pressable, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, shadow } from "@/theme/tokens";

export function Fab({
  onPress,
  icon = "add",
  bottom = 28,
}: {
  onPress?: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  bottom?: number;
}) {
  const insets = useSafeAreaInsets();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.fab,
        { bottom: bottom + insets.bottom },
        shadow.lifted,
        pressed && styles.pressed,
      ]}
    >
      <Ionicons name={icon} size={26} color={colors.white} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    right: 24,
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    backgroundColor: colors.brand,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { opacity: 0.9, transform: [{ scale: 0.96 }] },
});
