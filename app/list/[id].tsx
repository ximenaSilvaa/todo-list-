import { memo, useCallback, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { getLists } from "@/services/lists/getLists";
import { deleteList } from "@/services/lists/deleteList";
import { getTasks } from "@/services/tasks/getTasks";
import { updateTask } from "@/services/tasks/updateTask";
import { List, Task } from "@/services/types";
import {
  AppHeader,
  Button,
  EmptyState,
  Tag,
  TaskRow,
} from "@/components/kit";
import { colors, pickAccent, radius, shadow, spacing, type } from "@/theme/tokens";
import { toBackendDateTime } from "@/lib/datetime";

const EMPTY_RIGHT = <View />;

function ItemSeparator() {
  return <View style={styles.itemGap} />;
}

export default function ListDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [list, setList] = useState<List | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const first = useRef(true);

  const load = useCallback(async () => {
    const [allLists, listTasks] = await Promise.all([getLists(), getTasks(id)]);
    setList(allLists.find((l) => l.id === id) ?? null);
    setTasks(listTasks);
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        if (first.current) setLoading(true);
        try {
          await load();
          if (active) setError(null);
        } catch (e) {
          if (active) setError((e as Error).message);
        } finally {
          if (active) {
            setLoading(false);
            first.current = false;
          }
        }
      })();
      return () => {
        active = false;
      };
    }, [load]),
  );

  const toggle = useCallback(async (task: Task) => {
    const next = !task.completed;
    setTasks((prev) =>
      prev.map((t) => (t.uuid === task.uuid ? { ...t, completed: next } : t)),
    );
    try {
      await updateTask({
        uuid: task.uuid,
        title: task.title,
        description: task.description,
        completed: next,
        completedAt: next ? toBackendDateTime(new Date()) : null,
        dueDate: task.dueDate,
        listUuid: task.listUuid,
        priority: task.priority,
        ownerId: task.ownerId,
      });
    } catch (e) {
      setTasks((prev) =>
        prev.map((t) => (t.uuid === task.uuid ? { ...t, completed: task.completed } : t)),
      );
      Alert.alert("Error", (e as Error).message);
    }
  }, []);

  const openTask = useCallback((uuid: string) => router.push(`/task/${uuid}`), [router]);
  const openEdit = useCallback(() => router.push(`/list/edit/${id}`), [router, id]);
  const openCreate = useCallback(() => router.push(`/task/new?listId=${id}`), [router, id]);
  const doDeleteList = useCallback(async () => {
    setDeleting(true);
    try {
      await deleteList(id);
      router.back();
    } catch (e) {
      setDeleting(false);
      Alert.alert("Error", (e as Error).message);
    }
  }, [id, router]);

  const accent = pickAccent(id ?? "");

  const sections = useMemo(() => {
    const pending = tasks.filter((t) => !t.completed);
    const completed = tasks.filter((t) => t.completed);
    const result: { title: string; badge: string; data: Task[] }[] = [];
    if (pending.length) {
      result.push({ title: "Tareas pendientes", badge: `${pending.length} restantes`, data: pending });
    }
    if (completed.length) {
      result.push({ title: "Completadas", badge: `${completed.length}`, data: completed });
    }
    return result;
  }, [tasks]);

  const keyExtractor = useCallback((t: Task) => t.uuid, []);

  const renderItem = useCallback(
    ({ item }: { item: Task }) => (
      <DetailTaskRow task={item} accent={accent} onToggle={toggle} onOpen={openTask} />
    ),
    [accent, toggle, openTask],
  );

  const renderSectionHeader = useCallback(
    ({ section }: { section: { title: string; badge: string } }) => (
      <View style={styles.sectionHead}>
        <Text style={type.eyebrow}>{section.title}</Text>
        <Tag label={section.badge} tone="neutral" />
      </View>
    ),
    [],
  );

  const Hero = (
    <View>
      <LinearGradient
        colors={colors.brandGradient}
        start={GRADIENT_START}
        end={GRADIENT_END}
        style={[styles.hero, shadow.lifted]}
      >
        <View style={styles.heroPill}>
          <Text style={[type.tag, styles.heroPillText]}>Lista</Text>
        </View>
        <Text style={[type.h2, styles.heroTitle]}>{list?.title}</Text>
        {list?.description ? (
          <Text style={styles.heroSubtitle}>{list.description}</Text>
        ) : null}
      </LinearGradient>

      <Text style={[type.eyebrow, styles.tasksLabel]}>Tareas</Text>
      <Button
        title="Nueva tarea"
        onPress={openCreate}
        icon={<Ionicons name="add" size={20} color={colors.white} />}
        style={styles.newTaskBtn}
      />
    </View>
  );

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="back"
        title={list?.title ?? "Lista"}
        right={
          <View style={styles.headerActions}>
            <Pressable onPress={openEdit} hitSlop={8}>
              <Ionicons name="create-outline" size={20} color={colors.textSecondary} />
            </Pressable>
            <Pressable onPress={doDeleteList} hitSlop={8} disabled={deleting}>
              {deleting ? (
                <ActivityIndicator size="small" color={colors.danger} />
              ) : (
                <Ionicons name="trash-outline" size={20} color={colors.danger} />
              )}
            </Pressable>
          </View>
        }
      />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.brand} />
        </View>
      ) : error ? (
        <View style={styles.center}>
          <EmptyState icon="cloud-offline-outline" title="No pudimos cargar la lista" subtitle={error} />
        </View>
      ) : tasks.length === 0 ? (
        <SectionList
          sections={[]}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ListHeaderComponent={Hero}
          ListFooterComponent={
            <EmptyState
              icon="checkmark-done-outline"
              title="Sin tareas todavía"
              subtitle="Usa el botón “Nueva tarea” de arriba para empezar a organizarte."
            />
          }
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          renderSectionHeader={renderSectionHeader}
          ListHeaderComponent={Hero}
          stickySectionHeadersEnabled={false}
          ItemSeparatorComponent={ItemSeparator}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        />
      )}

    </View>
  );
}

const DetailTaskRow = memo(function DetailTaskRow({
  task,
  accent,
  onToggle,
  onOpen,
}: {
  task: Task;
  accent: string;
  onToggle: (task: Task) => void;
  onOpen: (uuid: string) => void;
}) {
  const handleToggle = useCallback(() => onToggle(task), [onToggle, task]);
  const handleOpen = useCallback(() => onOpen(task.uuid), [onOpen, task.uuid]);
  return (
    <TaskRow
      title={task.title}
      subtitle={task.description}
      completed={task.completed}
      accent={task.completed ? undefined : accent}
      onToggle={handleToggle}
      onPress={handleOpen}
      right={task.completed ? EMPTY_RIGHT : undefined}
    />
  );
});

const GRADIENT_START = { x: 0, y: 0 };
const GRADIENT_END = { x: 1, y: 1 };

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: spacing.xl },
  content: { paddingHorizontal: spacing.screenX, paddingBottom: 120 },
  tasksLabel: { marginBottom: spacing.md },
  newTaskBtn: { marginBottom: spacing.section },
  hero: {
    borderRadius: radius.md,
    padding: spacing.xxl,
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  heroPill: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  heroPillText: { color: colors.white },
  heroTitle: { color: colors.white },
  heroSubtitle: { ...type.bodySm, color: colors.brandPillBg },
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
    backgroundColor: colors.background,
    paddingTop: spacing.lg,
  },
  itemGap: { height: spacing.md },
  headerActions: { flexDirection: "row", alignItems: "center", gap: spacing.lg },
});
