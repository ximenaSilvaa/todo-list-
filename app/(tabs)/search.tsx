import { memo, useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { getLists } from "@/services/lists/getLists";
import { getAllTasks } from "@/services/tasks/getAllTasks";
import { List, Task } from "@/services/types";
import { AppHeader, EmptyState, Tag, TaskRow } from "@/components/kit";
import { colors, pickAccent, radius, shadow, spacing, type } from "@/theme/tokens";

type Row =
  | { kind: "list"; list: List; count: number }
  | { kind: "task"; task: Task };

function ItemSeparator() {
  return <View style={styles.itemGap} />;
}
function SectionGap() {
  return <View style={styles.sectionGap} />;
}

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [lists, setLists] = useState<List[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [l, t] = await Promise.all([getLists(), getAllTasks()]);
        setLists(l);
        setTasks(t);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const match = (s?: string) => (s ?? "").toLowerCase().includes(q);

    const listRows: Row[] = lists
      .filter((l) => match(l.title) || match(l.description))
      .map((l) => ({
        kind: "list",
        list: l,
        count: tasks.filter((t) => t.listUuid === l.id).length,
      }));
    const taskRows: Row[] = tasks
      .filter((t) => match(t.title) || match(t.description))
      .map((t) => ({ kind: "task", task: t }));

    const result: { title: string; data: Row[] }[] = [];
    if (listRows.length) result.push({ title: "Listas", data: listRows });
    if (taskRows.length) result.push({ title: "Tareas", data: taskRows });
    return result;
  }, [query, lists, tasks]);

  const hasQuery = query.trim().length > 0;
  const noResults = hasQuery && sections.length === 0;

  const openList = useCallback((id: string) => router.push(`/list/${id}`), [router]);
  const openTask = useCallback((uuid: string) => router.push(`/task/${uuid}`), [router]);
  const clearQuery = useCallback(() => setQuery(""), []);

  const keyExtractor = useCallback(
    (row: Row) => (row.kind === "list" ? `l-${row.list.id}` : `t-${row.task.uuid}`),
    [],
  );

  const renderItem = useCallback(
    ({ item }: { item: Row }) =>
      item.kind === "list" ? (
        <ListResultRow row={item} onPress={openList} />
      ) : (
        <TaskResultRow task={item.task} onPress={openTask} />
      ),
    [openList, openTask],
  );

  const renderSectionHeader = useCallback(
    ({ section }: { section: { title: string; data: Row[] } }) => (
      <View style={styles.sectionHead}>
        <Text style={type.eyebrow}>{section.title}</Text>
        <Text style={[type.meta, styles.count]}>
          {section.data.length}{" "}
          {section.data.length === 1 ? "resultado" : "resultados"}
        </Text>
      </View>
    ),
    [],
  );

  return (
    <View style={styles.screen}>
      <AppHeader variant="brand" />

      <View style={styles.searchBarWrap}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={colors.textTertiary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar tareas, listas o notas…"
            placeholderTextColor={colors.textTertiary}
            style={styles.searchInput}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />
          {hasQuery && (
            <Pressable onPress={clearQuery} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={colors.textTertiary} />
            </Pressable>
          )}
        </View>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.brand} />
        </View>
      ) : error ? (
        <EmptyState icon="cloud-offline-outline" title="Error al cargar" subtitle={error} />
      ) : !hasQuery ? (
        <EmptyState
          icon="search-outline"
          title="¿Qué estás buscando?"
          subtitle="Escribe para encontrar tus listas y tareas al instante."
        />
      ) : noResults ? (
        <EmptyState
          icon="sad-outline"
          title="Sin resultados"
          subtitle={`No encontramos nada para “${query.trim()}”.`}
        />
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          renderSectionHeader={renderSectionHeader}
          stickySectionHeadersEnabled={false}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={ItemSeparator}
          SectionSeparatorComponent={SectionGap}
        />
      )}
    </View>
  );
}

const ListResultRow = memo(function ListResultRow({
  row,
  onPress,
}: {
  row: { list: List; count: number };
  onPress: (id: string) => void;
}) {
  const accent = pickAccent(row.list.id);
  const handlePress = useCallback(() => onPress(row.list.id), [onPress, row.list.id]);
  return (
    <Pressable onPress={handlePress} style={pressableStyle}>
      <View style={[styles.listIcon, { backgroundColor: accent + "1A" }]}>
        <Ionicons name="folder-open" size={18} color={accent} />
      </View>
      <View style={styles.listTexts}>
        <Text style={type.cardTitle} numberOfLines={1}>
          {row.list.title}
        </Text>
        <Text style={type.meta}>
          {row.count} tarea{row.count === 1 ? "" : "s"}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.borderStrong} />
    </Pressable>
  );
});

const TaskResultRow = memo(function TaskResultRow({
  task,
  onPress,
}: {
  task: Task;
  onPress: (uuid: string) => void;
}) {
  const handlePress = useCallback(() => onPress(task.uuid), [onPress, task.uuid]);
  return (
    <TaskRow
      title={task.title}
      subtitle={task.description}
      completed={task.completed}
      onPress={handlePress}
      right={
        task.completed ? (
          <Tag label="Completada" tone="green" />
        ) : (
          <Ionicons name="chevron-forward" size={18} color={colors.borderStrong} />
        )
      }
    />
  );
});

const pressableStyle = ({ pressed }: { pressed: boolean }) => [
  styles.listRow,
  shadow.card,
  pressed && styles.pressed,
];

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  searchBarWrap: { paddingHorizontal: spacing.screenX, paddingBottom: spacing.lg },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surfaceFilled,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
  },
  searchInput: {
    flex: 1,
    fontFamily: type.body.fontFamily,
    fontSize: 16,
    color: colors.text,
    padding: 0,
  },
  listContent: { paddingHorizontal: spacing.screenX, paddingBottom: 120 },
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  count: { color: colors.brand },
  itemGap: { height: spacing.md },
  sectionGap: { height: spacing.xl },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
  },
  listTexts: { flex: 1 },
  pressed: { opacity: 0.92 },
  listIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
});
