import { useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import { colors, fontFamily, radius, spacing, type } from "@/theme/tokens";
import { toBackendDateTime } from "@/lib/datetime";

function noonLocal(d: Date): string {
  const x = new Date(d);
  x.setHours(12, 0, 0, 0);
  return toBackendDateTime(x);
}

function formatDate(iso: string | null): string {
  if (!iso) return "Sin fecha";
  return new Date(iso).toLocaleDateString("es", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface DateFieldProps {
  label?: string;
  value: string | null;
  onChange: (iso: string | null) => void;
}

export function DateField({ label, value, onChange }: DateFieldProps) {
  const [show, setShow] = useState(false);

  const handle = (event: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === "android") setShow(false);
    if (event.type === "set" && date) onChange(noonLocal(date));
  };

  return (
    <View style={styles.group}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View style={styles.row}>
        <Pressable style={styles.field} onPress={() => setShow(true)}>
          <Ionicons name="calendar-outline" size={18} color={colors.brand} />
          <Text
            style={[type.label, { color: value ? colors.text : colors.textTertiary }]}
          >
            {formatDate(value)}
          </Text>
        </Pressable>

        {value && (
          <Pressable onPress={() => onChange(null)} hitSlop={8} style={styles.clear}>
            <Ionicons name="close-circle" size={20} color={colors.textTertiary} />
          </Pressable>
        )}
      </View>

      {show && (
        <View style={styles.pickerWrap}>
          <DateTimePicker
            value={value ? new Date(value) : new Date()}
            mode="date"
            display={Platform.OS === "ios" ? "inline" : "default"}
            onChange={handle}
            accentColor={colors.brand}
          />
          {Platform.OS === "ios" && (
            <Pressable onPress={() => setShow(false)} style={styles.done}>
              <Text style={styles.doneText}>Listo</Text>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: spacing.md },
  label: {
    fontFamily: fontFamily.bodySemi,
    fontSize: 11,
    letterSpacing: 0.55,
    textTransform: "uppercase",
    color: colors.textSecondary,
  },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  field: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surfaceFilled,
    borderRadius: radius.md,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  clear: { padding: 4 },
  pickerWrap: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm,
  },
  done: {
    alignSelf: "flex-end",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  doneText: { fontFamily: fontFamily.bodyBold, fontSize: 16, color: colors.brand },
});
