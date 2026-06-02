import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { getAllTasks } from "@/services/tasks/getAllTasks";
import { createTask } from "@/services/tasks/createTask";
import { updateTask } from "@/services/tasks/updateTask";
import { deleteTask } from "@/services/tasks/deleteTask";
import { getLists } from "@/services/lists/getLists";
import { Priority, Task } from "@/services/types";
import { AppHeader, Button, DateField, Field } from "@/components/kit";
import { colors, fontFamily, radius, spacing, type } from "@/theme/tokens";

const PRIORITIES: { value: Priority; label: string; color: string }[] = [
  { value: "LOW", label: "Baja", color: colors.success },
  { value: "MEDIUM", label: "Media", color: colors.brand },
  { value: "HIGH", label: "Alta", color: colors.danger },
];

export default function TaskFormScreen() {
  const { id, listId: listIdParam } = useLocalSearchParams<{ id: string; listId?: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isNew = id === "new";

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("MEDIUM");
  const [dueDate, setDueDate] = useState<string | null>(null);
  const [listUuid, setListUuid] = useState<string>(listIdParam ?? "");
  const [listName, setListName] = useState<string>("");

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const original = useRef<Task | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [tasks, lists] = await Promise.all([
          isNew ? Promise.resolve<Task[]>([]) : getAllTasks(),
          getLists(),
        ]);

        if (!isNew) {
          const found = tasks.find((t) => t.uuid === id) ?? null;
          original.current = found;
          if (found) {
            setTitle(found.title);
            setDescription(found.description);
            setPriority(found.priority);
            setDueDate(found.dueDate);
            setListUuid(found.listUuid);
          }
        }

        const targetListId = isNew ? listIdParam : original.current?.listUuid;
        const l = lists.find((x) => x.id === targetListId);
        if (l) setListName(l.title);
      } catch (e) {
        Alert.alert("Error", (e as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id, isNew, listIdParam]);

  const onSave = useCallback(async () => {
    if (!title.trim()) {
      Alert.alert("Falta el título", "Ponle un título a la tarea.");
      return;
    }
    if (!listUuid) {
      Alert.alert("Falta la lista", "No se pudo determinar a qué lista pertenece.");
      return;
    }
    setSaving(true);
    try {
      if (isNew) {
        await createTask({
          title: title.trim(),
          description: description.trim(),
          dueDate,
          priority,
          listUuid,
        });
      } else {
        await updateTask({
          uuid: id,
          title: title.trim(),
          description: description.trim(),
          completed: original.current?.completed ?? false,
          completedAt: original.current?.completedAt ?? null,
          dueDate,
          listUuid,
          priority,
          ownerId: original.current?.ownerId,
        });
      }
      router.back();
    } catch (e) {
      Alert.alert("Error", (e as Error).message);
    } finally {
      setSaving(false);
    }
  }, [title, description, dueDate, priority, listUuid, isNew, id, router]);

  const doDelete = async () => {
    setDeleting(true);
    try {
      await deleteTask(id);
      router.back();
    } catch (e) {
      setDeleting(false);
      Alert.alert("Error", (e as Error).message);
    }
  };

  if (loading) {
    return (
      <View style={styles.screen}>
        <AppHeader variant="back" title={isNew ? "Nueva tarea" : "Editar tarea"} />
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.brand} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="back"
        title={isNew ? "Nueva tarea" : "Editar tarea"}
        right={
          !isNew ? (
            <Pressable onPress={doDelete} hitSlop={8} disabled={deleting}>
              {deleting ? (
                <ActivityIndicator size="small" color={colors.danger} />
              ) : (
                <Ionicons name="trash-outline" size={20} color={colors.danger} />
              )}
            </Pressable>
          ) : undefined
        }
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {listName ? (
          <View style={styles.listChip}>
            <Ionicons name="folder-open" size={14} color={colors.brand} />
            <Text style={[type.meta, { color: colors.brand }]}>{listName}</Text>
          </View>
        ) : null}

        <Field
          label="Título"
          variant="filled"
          placeholder="¿Qué hay que hacer?"
          value={title}
          onChangeText={setTitle}
        />

        <Field
          label="Descripción"
          variant="filled"
          placeholder="Detalles, notas, enlaces…"
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <View style={styles.group}>
          <Text style={styles.groupLabel}>Prioridad</Text>
          <View style={styles.row}>
            {PRIORITIES.map((p) => {
              const active = priority === p.value;
              return (
                <Pressable
                  key={p.value}
                  onPress={() => setPriority(p.value)}
                  style={[
                    styles.chip,
                    active && { backgroundColor: p.color, borderColor: p.color },
                  ]}
                >
                  <Ionicons
                    name="flag"
                    size={14}
                    color={active ? colors.white : p.color}
                  />
                  <Text style={[styles.chipText, { color: active ? colors.white : colors.textSecondary }]}>
                    {p.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <DateField label="Vencimiento" value={dueDate} onChange={setDueDate} />
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
        <Button
          title={isNew ? "Crear tarea" : "Guardar cambios"}
          onPress={onSave}
          loading={saving}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  content: { paddingHorizontal: spacing.screenX, paddingTop: spacing.sm, paddingBottom: 32, gap: spacing.xl },
  listChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    backgroundColor: "rgba(0,91,191,0.1)",
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  group: { gap: spacing.md },
  groupLabel: {
    fontFamily: fontFamily.bodySemi,
    fontSize: 11,
    letterSpacing: 0.55,
    textTransform: "uppercase",
    color: colors.textSecondary,
  },
  row: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipText: { fontFamily: fontFamily.bodySemi, fontSize: 14 },
  footer: {
    paddingHorizontal: spacing.screenX,
    paddingTop: spacing.md,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
