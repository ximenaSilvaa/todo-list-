import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { createList } from "@/services/lists/createList";
import { updateList } from "@/services/lists/updateList";
import { getLists } from "@/services/lists/getLists";
import { AppHeader, Button, Field } from "@/components/kit";
import { colors, radius, spacing, type } from "@/theme/tokens";

interface ListFormScreenProps {
  mode: "create" | "edit";
  listId?: string;
}

export function ListFormScreen({ mode, listId }: ListFormScreenProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isEdit = mode === "edit";

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (!isEdit || !listId) return;
    getLists()
      .then((lists) => {
        const l = lists.find((x) => x.id === listId);
        if (l) {
          setTitle(l.title);
          setDescription(l.description);
          setIsPublic(l.visibility);
        }
      })
      .catch((e) => Alert.alert("Error", (e as Error).message))
      .finally(() => setLoading(false));
  }, [isEdit, listId]);

  const onSave = async () => {
    if (!title.trim()) {
      Alert.alert("Falta el título", "Ponle un nombre a la lista.");
      return;
    }
    setSaving(true);
    try {
      if (isEdit && listId) {
        await updateList({
          id: listId,
          title: title.trim(),
          description: description.trim(),
          visibility: isPublic,
        });
      } else {
        await createList({
          title: title.trim(),
          description: description.trim(),
          visibility: isPublic,
        });
      }
      router.back();
    } catch (e) {
      Alert.alert("Error", (e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <AppHeader variant="back" title={isEdit ? "Editar lista" : "Nueva lista"} />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.brand} />
        </View>
      ) : (
        <View style={styles.content}>
          <Field
            label="Título de la lista"
            variant="outlined"
            placeholder="ej. Cálculo - Final"
            value={title}
            onChangeText={setTitle}
            autoFocus={!isEdit}
          />

          <Field
            label="Descripción (opcional)"
            variant="outlined"
            placeholder="Notas sobre esta colección…"
            value={description}
            onChangeText={setDescription}
            multiline
          />

          <View style={styles.switchRow}>
            <View style={styles.switchLabel}>
              <Ionicons
                name={isPublic ? "earth" : "lock-closed"}
                size={18}
                color={colors.textSecondary}
              />
              <View>
                <Text style={type.label}>
                  {isPublic ? "Lista pública" : "Lista privada"}
                </Text>
                <Text style={type.meta}>
                  {isPublic ? "Visible para otros usuarios." : "Solo tú la ves."}
                </Text>
              </View>
            </View>
            <Switch
              value={isPublic}
              onValueChange={setIsPublic}
              trackColor={{ false: colors.borderStrong, true: colors.brand }}
              thumbColor={colors.white}
            />
          </View>
        </View>
      )}

      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
        <Button
          title={isEdit ? "Guardar cambios" : "Crear lista"}
          onPress={onSave}
          loading={saving}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  content: { flex: 1, paddingHorizontal: spacing.screenX, paddingTop: spacing.md, gap: spacing.xl },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.lg,
  },
  switchLabel: { flexDirection: "row", alignItems: "center", gap: spacing.md, flex: 1 },
  footer: {
    paddingHorizontal: spacing.screenX,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
